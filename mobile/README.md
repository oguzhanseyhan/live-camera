# YEO Saha PWA

Ana uygulama bağlantısı: https://oguzhanseyhan.github.io/live-camera/mobile/

Bu uygulama taşeron test formu ve merkez mühendis paneline giriş kapısıdır. Test, kamera, fotoğraf/video aktarımı, onay/red ve kayıt işlemleri mevcut Google Apps Script, Drive ve E-Tablolar sisteminde kalır.

## Resmî logo
Uygulama, taşeron ve merkez sayfaları aynı YEO Teknoloji logo PNG'sini kullanır:
https://www.greatplacetowork.com.tr/media/wn5bgpp3/yeo-teknoloji-enerji-ve-enduestri_tr1_tr_67f3d4f21d6ae45e71b4b2ec_logo.png

Bu logo, YEO'nun kendi sitesinde yayımladığı 15.10.2025 sürümlü Energy and Energy Efficiency Policy belgesindeki amblemle karşılaştırılmıştır:
https://yeo.com.tr/wp-content/uploads/2026/02/Energy-and-Energy-Efficiency-Policy.pdf

Logonun görünümü mavi-gri dairesel zemin, beyaz stilize "yeo" ve "e" harfinde kırmızı detaydır. Önceki elle çizilmiş SVG ve PNG simgeleri artık PWA sayfasında, manifestte veya service worker önbelleğinde kullanılmaz.

## Kullanım
- Taşeronlar Taşeron Test Formu bağlantısını açar.
- Mühendisler Merkez Mühendis Panelini açar; PIN ve e-posta OTP doğrulaması mevcut merkez sisteminden yapılır.
- YEO'yu bu cihaza yükle düğmesi destekleyen tarayıcılarda gerçek kurulum teklifini açar.
- Ana YEO bağlantısı: https://oguzhanseyhan.github.io/live-camera/mobile/

Logo görüntüsü ayrı bir HTTPS görsel sunucusundan çağrılır. Bu nedenle logo dosyasının gösterilmesi için internet gerekir; YEO'nun form ve onay akışları da internet bağlantısı gerektirir.
