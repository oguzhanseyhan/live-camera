# YEO Saha PWA

Ana uygulama bağlantısı: https://oguzhanseyhan.github.io/live-camera/mobile/

Bu ekran YEO taşeron formu ve merkez mühendis paneline giriş kapısıdır. Form, kamera, fotoğraf/video aktarımı, onay/red ve kayıt işlemleri mevcut Google Apps Script, Drive ve E-Tablolar sisteminde devam eder.

## Kullanım

- Taşeronlar **Taşeron Test Formu** bağlantısını açar.
- Mühendisler **Merkez Mühendis Paneli** bağlantısını açar; PIN ve e-posta OTP doğrulaması mevcut merkez sistemi tarafından yapılır.
- **YEO'yu bu cihaza yükle** düğmesi destekleyen tarayıcılarda gerçek kurulum penceresini açar. Tarayıcı kurulum teklifi sunmazsa masaüstü Chrome için **Kısayol oluştur → Pencere olarak aç** yönergesini, Android için Chrome ana ekrana ekleme adımlarını ve iOS için Safari paylaşım adımlarını gösterir. Masaüstü kısayolu, tarayıcı yerel kurulum sunmadığında gerçek yerel PWA kurulumu değil, uygulama benzeri bir pencere kısayoludur.
- **YEO bağlantısını kopyala** düğmesi çalışanlara gönderilecek ana bağlantıyı kopyalar.
- YEO sunucu adresi merkezi olarak sabittir; taşeronların cihazlarında bağlantı/endpoint ayarı yapması gerekmez.
- İnternet yokken yalnızca uygulama başlangıç kabuğu açılabilir. Test gönderimi ve merkez onay işlemleri internet bağlantısı gerektirir.

## GitHub Pages yol güvenliği

GitHub Pages proje adresi `/live-camera/` yolunu kullandığından PWA manifestindeki `id`, `start_url`, `scope` ve ikon yolları açıkça `/live-camera/mobile/` altında tanımlıdır. Kurulu uygulamanın yanlışlıkla `https://oguzhanseyhan.github.io/` köküne yönelmesi önlenir.

`https://oguzhanseyhan.github.io/` bu projenin uygulama adresi değildir. Kullanılacak kalıcı bağlantı şudur:

`https://oguzhanseyhan.github.io/live-camera/mobile/`

Proje içindeki bulunamayan sayfalar için kök `404.html`, kullanıcıya YEO giriş bağlantısını gösterir. Bu 404 sayfası yalnızca bu GitHub Pages projesinin kapsamındaki hatalı yollar içindir.

GitHub Actions statik kontrolleri HTML, JavaScript, manifest yolları, service worker ve ikonları doğrular. Bu kontroller tek başına gerçek bir telefon/Chrome kurulum penceresinin açıldığını veya Apps Script arka ucunun canlı çalıştığını kanıtlamaz.
