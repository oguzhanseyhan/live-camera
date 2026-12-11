import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const htmlPath = "mobile/index.html";
const workerPath = "mobile/sw.js";
const manifestPath = "mobile/manifest.webmanifest";

for (const path of [htmlPath, workerPath, manifestPath, "mobile/icons/yeo-app.svg"]) {
  assert.ok(existsSync(path), `Missing required PWA asset: ${path}`);
}

const html = readFileSync(htmlPath, "utf8");
const worker = readFileSync(workerPath, "utf8");
const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));

assert.match(html, /<html lang="tr">/i, "PWA page must declare Turkish language.");
assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/, "PWA manifest link is missing.");
assert.match(html, /id="contractorLink"/, "Contractor entry link is missing.");
assert.match(html, /id="centerLink"/, "Center entry link is missing.");
assert.match(html, /id="installButton"/, "Install control is missing.");
assert.match(html, /DEFAULT_APPS_SCRIPT_URL='https:\/\/script\.google\.com\/macros\/s\/[^']+\/exec'/, "Default YEO Apps Script /exec URL is missing.");

const inlineScripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(match => match[1]);
assert.ok(inlineScripts.length > 0, "No inline JavaScript was found in the PWA page.");
for (let index = 0; index < inlineScripts.length; index += 1) {
  new vm.Script(inlineScripts[index], { filename: `${htmlPath}:script-${index + 1}` });
}
new vm.Script(worker, { filename: workerPath });

assert.equal(manifest.lang, "tr-TR", "Manifest language must remain Turkish.");
assert.equal(manifest.start_url, "/mobile/", "Unexpected PWA start URL.");
assert.equal(manifest.scope, "/mobile/", "Unexpected PWA scope.");
assert.equal(manifest.display, "standalone", "PWA must remain installable in standalone mode.");
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0, "PWA icon definition is missing.");

console.log("YEO PWA validation passed: HTML, inline JavaScript, service worker, manifest and required assets are valid.");
