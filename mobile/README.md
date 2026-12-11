# YEO Saha PWA

YEO taşeron saha test formu ve merkez mühendis paneli için ana ekrana kurulabilir mobil başlatıcı.

- GitHub Pages adresi: https://oguzhanseyhan.github.io/live-camera/mobile/
- İlk açılışta mevcut Apps Script web uygulamasının /exec adresini tanımlayın.
- Taşeron bağlantısı ana formu açar; merkez bağlantısı aynı dağıtımın ?page=center adresini açar.
- Kamera kayıt ekranı taşeron formunun içinden açılmaya devam eder.
- PWA kabuğu çevrimdışı açılabilir; test ve onay işlemleri internet bağlantısı ister.

Bu ilk aşama, mevcut Apps Script google.script.run arayüzlerini PWA içine taşımamaktadır. Mevcut arka uç ve web sayfaları korunur; PWA yalnızca kurulabilir mobil giriş kapısı sağlar. Tam tek-origin PWA dönüşümü için Apps Script işlemlerinin API katmanına taşınması gerekir.
