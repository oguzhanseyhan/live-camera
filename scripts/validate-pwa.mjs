import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Script } from 'node:vm';

const ROOT = process.cwd();
const DEPLOYMENT_URL = new URL('https://oguzhanseyhan.github.io/live-camera/mobile/');

function fail(message) {
  console.error('PWA validation failed: ' + message);
  process.exitCode = 1;
}

async function read(relativePath) {
  return readFile(resolve(ROOT, relativePath), 'utf8');
}

async function exists(relativePath) {
  try {
    await access(resolve(ROOT, relativePath));
    return true;
  } catch {
    return false;
  }
}

function checkJavaScript(file, source) {
  try {
    new Script(source, { filename: file });
  } catch (error) {
    fail('JavaScript syntax error in ' + file + ': ' + error.message);
  }
}

function checkInlineScripts(file, html) {
  const blocks = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script\\s*>/gi)];
  if (!blocks.length) {
    fail('No inline JavaScript block found in ' + file + '.');
    return;
  }
  blocks.forEach((match, index) => {
    if (/\\bsrc\\s*=/.test(match[0].slice(0, match[0].indexOf('>') + 1))) return;
    checkJavaScript(file + ' inline script ' + (index + 1), match[1]);
  });
}

const manifestText = await read('mobile/manifest.webmanifest');
const manifest = JSON.parse(manifestText);
const manifestUrl = new URL('./manifest.webmanifest', DEPLOYMENT_URL);
const resolvedScope = new URL(manifest.scope, manifestUrl);
const resolvedStart = new URL(manifest.start_url, manifestUrl);
const resolvedId = new URL(manifest.id, manifestUrl);

if (resolvedScope.origin !== DEPLOYMENT_URL.origin ||
    !DEPLOYMENT_URL.pathname.startsWith(resolvedScope.pathname)) {
  fail('Manifest scope must contain the GitHub Pages /live-camera/mobile/ deployment path.');
}

if (!resolvedStart.href.startsWith(resolvedScope.href)) {
  fail('Manifest start_url must be inside the declared PWA scope.');
}

if (resolvedId.origin !== DEPLOYMENT_URL.origin ||
    !resolvedId.pathname.startsWith(resolvedScope.pathname)) {
  fail('Manifest id must resolve inside the declared PWA scope.');
}

for (const icon of manifest.icons || []) {
  const iconUrl = new URL(icon.src, manifestUrl);
  if (iconUrl.origin !== DEPLOYMENT_URL.origin ||
      !iconUrl.pathname.startsWith(resolvedScope.pathname)) {
    fail('PWA icon must resolve inside the PWA scope: ' + icon.src);
  }
  const relative = iconUrl.pathname.replace('/live-camera/', '');
  if (!(await exists(relative))) fail('PWA icon file is missing: ' + relative);
}

for (const path of [
  'mobile/index.html',
  'mobile/sw.js',
  'mobile/manifest.webmanifest',
  'mobile/icons/yeo-app.svg'
]) {
  if (!(await exists(path))) fail('Required PWA file is missing: ' + path);
}

const html = await read('mobile/index.html');
const worker = await read('mobile/sw.js');
const rootCamera = await read('index.html');

if (!html.includes('href="./manifest.webmanifest"')) {
  fail('PWA entry page does not link to its manifest.');
}

if (!html.includes("navigator.serviceWorker.register('./sw.js')")) {
  fail('PWA entry page does not register its service worker.');
}

if (!worker.includes('self.registration.scope')) {
  fail('Service worker must derive its path from the actual registration scope.');
}

if (worker.includes("startsWith('/mobile/')")) {
  fail('Service worker contains a root-relative /mobile/ check that breaks project Pages paths.');
}

if (!worker.includes("request.mode === 'navigate'")) {
  fail('Service worker navigation fallback is missing.');
}

checkJavaScript('mobile/sw.js', worker);
checkInlineScripts('mobile/index.html', html);
checkInlineScripts('index.html', rootCamera);

// Catch accidental commits of common credentials and real Apps Script deployment URLs.
// The user-entered /exec address is deliberately not hardcoded into the public launcher.
const publicSources = [
  ['mobile/index.html', html],
  ['index.html', rootCamera]
];

const secretPatterns = [
  ['Google API key', /AIza[0-9A-Za-z_-]{30,}/],
  ['GitHub token', /(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['OpenAI-style API key', /sk-[A-Za-z0-9]{30,}/],
  ['Private key block', /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ['Hard-coded Apps Script deployment URL', /https:\\/\\/script\\.google\\.com\\/macros\\/s\\/[A-Za-z0-9_-]{25,}\\/exec/]
];

for (const [file, content] of publicSources) {
  for (const [label, pattern] of secretPatterns) {
    if (pattern.test(content)) fail(label + ' pattern detected in ' + file + '.');
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}

console.log('PWA validation passed.');
console.log('Deployment base: ' + DEPLOYMENT_URL.href);
console.log('Resolved scope: ' + resolvedScope.href);
console.log('Resolved start URL: ' + resolvedStart.href);
console.log('Service worker and inline JavaScript syntax are valid.');
console.log('Public source scan found no common credential/deployment URL patterns.');
