import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const requiredFiles = [
  'mobile/index.html',
  'mobile/sw.js',
  'mobile/manifest.webmanifest',
  'mobile/assets/yeo-energy-background.svg',
  '404.html'
];
for (const path of requiredFiles) assert.ok(existsSync(path), 'Missing required PWA asset: ' + path);

const html=readFileSync('mobile/index.html','utf8');
const worker=readFileSync('mobile/sw.js','utf8');
const manifest=JSON.parse(readFileSync('mobile/manifest.webmanifest','utf8'));
const notFound=readFileSync('404.html','utf8');
const logoUrl='https://www.greatplacetowork.com.tr/media/wn5bgpp3/yeo-teknoloji-enerji-ve-enduestri_tr1_tr_67f3d4f21d6ae45e71b4b2ec_logo.png';

for (const part of [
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
  'installCard.hidden=true'
]) assert.ok(html.includes(part), 'HTML missing: ' + part);

assert.ok(html.includes('<img src="' + logoUrl + '" alt="YEO Teknoloji" decoding="async">'), 'PWA header does not use the original YEO logo.');
assert.ok(html.includes('<link rel="icon" type="image/png" href="' + logoUrl + '">'), 'Favicon does not use the original YEO logo.');
assert.ok(!html.includes('icons/yeo-app.svg'), 'Hand-drawn fallback icon must not be referenced.');
assert.ok(!html.includes('YEO bu cihaza kuruldu'), 'Installed message must remain hidden.');
assert.ok(!html.includes('YEO artık cihazındaki uygulama simgesinden açılabilir'), 'Installed helper text must remain hidden.');
assert.ok(!html.includes('YEO bağlantı ayarları'), 'Endpoint settings must remain removed.');

const script=html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
assert.ok(script, 'Inline JavaScript missing.');
new vm.Script(script[1], {filename:'mobile/index.html:inline-script'});
new vm.Script(worker, {filename:'mobile/sw.js'});

assert.equal(manifest.lang, 'tr-TR');
assert.equal(manifest.id, '/live-camera/mobile/');
assert.equal(manifest.start_url, '/live-camera/mobile/');
assert.equal(manifest.scope, '/live-camera/mobile/');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.icons.length, 2);
assert.ok(manifest.icons.some(icon=>icon.src===logoUrl && icon.sizes==='192x192' && icon.type==='image/png'), 'Official 192 icon is missing.');
assert.ok(manifest.icons.some(icon=>icon.src===logoUrl && icon.sizes==='512x512' && icon.type==='image/png'), 'Official 512 icon is missing.');
assert.ok(worker.includes('yeo-pwa-shell-v7'));
assert.ok(worker.includes('yeo-energy-background.svg'));
assert.ok(worker.includes('self.registration.scope'));
assert.ok(worker.includes('requestUrl.pathname.startsWith(APP_BASE_PATH)'));
assert.ok(!worker.includes('yeo-app.svg') && !worker.includes('yeo-app-192.png') && !worker.includes('yeo-app-512.png'), 'Old custom icons remain cached.');
assert.ok(notFound.includes('href="/live-camera/mobile/"'));
console.log('YEO PWA validation passed: official logo URL, updated manifest icons, install UI, energy background, JavaScript, service worker and 404 page.');
