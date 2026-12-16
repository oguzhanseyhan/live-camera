import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const requiredFiles = [
  'mobile/index.html',
  'mobile/sw.js',
  'mobile/manifest.webmanifest',
  'mobile/icons/yeo-app.svg',
  'mobile/icons/yeo-app-192.png',
  'mobile/icons/yeo-app-512.png',
  'mobile/icons/apple-touch-icon.png',
  'mobile/assets/yeo-energy-background.svg',
  '404.html'
];

for (const path of requiredFiles) {
  assert.ok(existsSync(path), 'Missing required PWA asset: ' + path);
}

const html = readFileSync('mobile/index.html', 'utf8');
const worker = readFileSync('mobile/sw.js', 'utf8');
const manifest = JSON.parse(readFileSync('mobile/manifest.webmanifest', 'utf8'));
const notFound = readFileSync('404.html', 'utf8');
const logo = readFileSync('mobile/icons/yeo-app.svg', 'utf8');
const backdrop = readFileSync('mobile/assets/yeo-energy-background.svg', 'utf8');

for (const text of [
  '<html lang="tr">',
  'rel="manifest" href="./manifest.webmanifest"',
  'id="contractorLink"',
  'id="centerLink"',
  'id="installButton"',
  'beforeinstallprompt',
  'navigator.install',
  'Kısayol oluştur',
  'Pencere olarak aç',
  'YEO bağlantısını kopyala',
  'yeo-energy-background.svg',
  'installCard.hidden=true',
  'https://script.google.com/macros/s/'
]) {
  assert.ok(html.includes(text), 'PWA HTML is missing: ' + text);
}

assert.ok(!html.includes('YEO bu cihaza kuruldu'), 'Installed-state message must not be shown.');
assert.ok(!html.includes('YEO artık cihazındaki uygulama simgesinden açılabilir'), 'Installed-state helper text must not be shown.');
assert.ok(!html.includes('YEO bağlantı ayarları'), 'Per-device endpoint settings must not be shown.');

const scriptMatch = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
assert.ok(scriptMatch, 'No inline JavaScript was found.');
new vm.Script(scriptMatch[1], { filename: 'mobile/index.html:inline-script' });
new vm.Script(worker, { filename: 'mobile/sw.js' });

assert.equal(manifest.lang, 'tr-TR');
assert.equal(manifest.id, '/live-camera/mobile/');
assert.equal(manifest.start_url, '/live-camera/mobile/');
assert.equal(manifest.scope, '/live-camera/mobile/');
assert.equal(manifest.display, 'standalone');
assert.ok(manifest.icons.some(icon =>
  icon.src === '/live-camera/mobile/icons/yeo-app.svg' &&
  icon.sizes === 'any' &&
  icon.type === 'image/svg+xml'
));
assert.ok(logo.includes('viewBox="0 0 512 512"'), 'YEO SVG app icon is invalid.');
assert.ok(backdrop.includes('viewBox="0 0 1600 900"'), 'Energy background SVG is invalid.');

const pageOrigin = 'https://oguzhanseyhan.github.io';
const expectedPath = '/live-camera/mobile/';
for (const field of ['id', 'start_url', 'scope']) {
  assert.equal(new URL(manifest[field], pageOrigin).pathname, expectedPath, 'Manifest path is incorrect: ' + field);
}

assert.ok(worker.includes('yeo-pwa-shell-v6'), 'Service worker cache version was not updated.');
assert.ok(worker.includes('yeo-energy-background.svg'), 'Service worker does not cache the energy illustration.');
assert.ok(worker.includes('self.registration.scope'), 'Service worker does not use its registered scope.');
assert.ok(worker.includes('requestUrl.pathname.startsWith(APP_BASE_PATH)'), 'Service worker path check is missing.');
assert.ok(notFound.includes('href="/live-camera/mobile/"'), 'Custom 404 page does not point to the YEO app.');

console.log('YEO PWA validation passed: path, SVG brand, energy background, install UI, JavaScript, service worker and 404 page.');
