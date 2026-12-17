import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const requiredFiles = [
  'mobile/index.html',
  'mobile/sw.js',
  'mobile/manifest.webmanifest',
  '404.html'
];
for (const path of requiredFiles) {
  assert.ok(existsSync(path), 'Missing required PWA asset: ' + path);
}

const html = readFileSync('mobile/index.html', 'utf8');
const worker = readFileSync('mobile/sw.js', 'utf8');
const manifest = JSON.parse(readFileSync('mobile/manifest.webmanifest', 'utf8'));
const notFound = readFileSync('404.html', 'utf8');
const logoUrl = 'https://www.greatplacetowork.com.tr/media/wn5bgpp3/yeo-teknoloji-enerji-ve-enduestri_tr1_tr_67f3d4f21d6ae45e71b4b2ec_logo.png';
const backgroundUrl = 'https://oguzhanseyhan.github.io/live-camera/mobile/assets/yeo-original-background.webp';

for (const part of [
  '<html lang="tr">',
  'rel="manifest" href="./manifest.webmanifest"',
  'id="contractorLink"',
  'id="centerLink"',
  'id="installButton"',
  'beforeinstallprompt',
  'Kısayol oluştur',
  'Pencere olarak aç',
  'YEO bağlantısını kopyala',
  'navigationStatus',
  'yeoNavigationStarted',
  'YEO sayfası açılıyor',
  'href="https://script.google.com"',
  'href="https://script.googleusercontent.com"',
  'href="https://docs.google.com"',
  backgroundUrl,
  'rel="preload" as="image"',
  'fetchpriority="high"',
  'installCard.hidden=true',
  'Paylaş → Ana Ekrana Ekle → Ekle.',
  'Bu Android tarayıcısı doğrudan kurulum penceresini desteklemiyor.'
]) {
  assert.ok(html.includes(part), 'HTML missing: ' + part);
}

assert.ok(!html.includes('images.pexels.com'), 'Main app must not depend on the remote Pexels background.');
assert.ok(!html.includes('target="_blank"'), 'Main app links must not open a new browser tab.');
assert.ok(html.includes('Navigator.prototype.install'), 'Web Install API feature detection is missing.');
assert.ok(html.includes('await navigator.install()'), 'Direct install API call is missing.');
assert.ok(html.includes("installButton.textContent='YEO uygulamasını indir'"), 'Install button must have one shared label for all platforms.');
assert.ok(!html.includes("iPhone'a ana ekrana ekle"), 'The install label must not be iOS-specific.');
assert.ok(html.includes('beforeinstallprompt'), 'Android Chrome install event is missing.');
assert.ok(html.includes('Paylaş → Ana Ekrana Ekle → Ekle.'), 'iOS install must use a short in-page instruction.');
assert.ok(html.includes('installButton.hidden=true'), 'Android install button must wait for native install eligibility.');
assert.ok(html.includes('Bu Android tarayıcısı doğrudan kurulum penceresini desteklemiyor.'), 'Android unsupported-browser state is missing.');
assert.ok(!html.includes("Bu bağlantıyı Safari'de aç"), 'Do not redirect iPhone users to Safari.');
assert.ok(html.includes('<img src="' + logoUrl + '" alt="YEO Teknoloji" decoding="async">'), 'Official YEO logo is missing.');
assert.ok(html.includes('<link rel="icon" type="image/png" href="' + logoUrl + '">'), 'Favicon does not use the official logo.');
assert.ok(!html.includes('YEO bu cihaza kuruldu'), 'Installed message must remain hidden.');
assert.ok(!html.includes('YEO artık cihazındaki uygulama simgesinden açılabilir'), 'Installed helper text must remain hidden.');
assert.ok(!html.includes('YEO bağlantı ayarları'), 'Endpoint settings must remain removed.');

const script = html.match(/<script\b[^>]*>([\s\S]*?)<\/script>/i);
assert.ok(script, 'Inline JavaScript missing.');
new vm.Script(script[1], { filename: 'mobile/index.html:inline-script' });
new vm.Script(worker, { filename: 'mobile/sw.js' });

assert.equal(manifest.lang, 'tr-TR');
assert.equal(manifest.id, '/live-camera/mobile/');
assert.equal(manifest.start_url, '/live-camera/mobile/');
assert.equal(manifest.scope, '/live-camera/mobile/');
assert.equal(manifest.display, 'standalone');
assert.ok(manifest.icons.some(icon => icon.src === logoUrl && icon.sizes === '192x192' && icon.type === 'image/png'));
assert.ok(manifest.icons.some(icon => icon.src === logoUrl && icon.sizes === '512x512' && icon.type === 'image/png'));
assert.ok(worker.includes('yeo-pwa-shell-v14'), 'Service worker cache version is incorrect.');
assert.ok(worker.includes('/live-camera/mobile/assets/yeo-original-background.webp'), 'Original YEO photo must be included in the app-shell cache.');
assert.ok(worker.includes('self.registration.scope'));
assert.ok(worker.includes('requestUrl.pathname.startsWith(APP_BASE_PATH)'));
assert.ok(!worker.includes('images.pexels.com'), 'Service worker must not rely on a remote Pexels image.');
assert.ok(notFound.includes('href="/live-camera/mobile/"'));

console.log('YEO PWA validation passed: official logo, original preloaded YEO WebP photo, same-window links, install UI, manifest paths, JavaScript, service-worker photo cache and 404 page.');
