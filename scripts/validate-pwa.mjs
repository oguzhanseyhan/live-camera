import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const requiredFiles = [
  "mobile/index.html",
  "mobile/sw.js",
  "mobile/manifest.webmanifest",
  "mobile/icons/yeo-app.svg",
  "mobile/icons/yeo-app-192.png",
  "mobile/icons/yeo-app-512.png",
  "mobile/icons/apple-touch-icon.png"
];

for (const path of requiredFiles) {
  assert.ok(existsSync(path), `Missing required PWA asset: ${path}`);
}

const html = readFileSync("mobile/index.html", "utf8");
const worker = readFileSync("mobile/sw.js", "utf8");
const manifest = JSON.parse(readFileSync("mobile/manifest.webmanifest", "utf8"));

assert.match(html, /<html lang="tr">/i, "PWA page must declare Turkish language.");
assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/, "PWA manifest link is missing.");
assert.match(html, /id="contractorLink"/, "Contractor entry link is missing.");
assert.match(html, /id="centerLink"/, "Center entry link is missing.");
assert.match(html, /id="installButton"/, "Install control is missing.");
assert.match(html, /rel="apple-touch-icon"[^>]+apple-touch-icon\.png/, "Apple touch icon is missing.");
assert.match(html, /DEFAULT_APPS_SCRIPT_URL='https:\/\/script\.google\.com\/macros\/s\/[^']+\/exec'/, "Default YEO Apps Script /exec URL is missing.");

const inlineScripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
assert.ok(inlineScripts.length > 0, "No inline JavaScript was found in the PWA page.");
for (let index = 0; index < inlineScripts.length; index += 1) {
  new vm.Script(inlineScripts[index], { filename: `mobile/index.html:script-${index + 1}` });
}
new vm.Script(worker, { filename: "mobile/sw.js" });

assert.equal(manifest.lang, "tr-TR", "Manifest language must remain Turkish.");
assert.equal(manifest.start_url, "/mobile/", "Unexpected PWA start URL.");
assert.equal(manifest.scope, "/mobile/", "Unexpected PWA scope.");
assert.equal(manifest.display, "standalone", "PWA must remain installable in standalone mode.");

const expectedIcons = [
  ["./icons/yeo-app-192.png", "192x192", "image/png"],
  ["./icons/yeo-app-512.png", "512x512", "image/png"]
];
for (const [src, size, type] of expectedIcons) {
  assert.ok(manifest.icons.some(icon => icon.src === src && icon.sizes === size && icon.type === type),
    `Manifest icon definition missing: ${src}`);
}

const pngSignature = Buffer.from([137,80,78,71,13,10,26,10]);
const pngChecks = [
  ["mobile/icons/yeo-app-192.png", 192],
  ["mobile/icons/yeo-app-512.png", 512],
  ["mobile/icons/apple-touch-icon.png", 180]
];
for (const [path, expectedSize] of pngChecks) {
  const png = readFileSync(path);
  assert.ok(png.subarray(0, 8).equals(pngSignature), `${path} is not a PNG file.`);
  assert.equal(png.readUInt32BE(16), expectedSize, `${path} width is incorrect.`);
  assert.equal(png.readUInt32BE(20), expectedSize, `${path} height is incorrect.`);
}

for (const icon of [
  "./icons/yeo-app.svg", "./icons/yeo-app-192.png", "./icons/yeo-app-512.png", "./icons/apple-touch-icon.png"
]) {
  assert.ok(worker.includes(icon.split("/").pop()), `Service worker does not cache ${icon}.`);
}

console.log("YEO PWA validation passed: HTML, inline JavaScript, service worker, manifest and PNG icon dimensions are valid.");
