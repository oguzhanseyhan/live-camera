# YEO Canlı Saha Kanıtı

Bu depo iki statik web arayüzü içerir:

- `index.html`: YEO taşeron formunun açtığı canlı kamera kanıt ekranı.
- `mobile/`: Taşeron formu ve Merkez mühendis paneli için kurulabilir PWA giriş ekranı.

## Kamera modülünün çalışma şekli

Kamera ekranı tek başına test kaydı oluşturmaz ve Google Drive'a doğrudan dosya yüklemez. Mevcut YEO taşeron formundan fotoğraf/video çekimi için açılır; yeni çekilen medya, kaynak origin ve tek kullanımlık oturum token'ı kontrol edilen `postMessage` protokolüyle açan forma aktarılır. Test kaydının oluşturulması ve medyanın saklanması mevcut Apps Script uygulamasının sorumluluğundadır.

Kamera sayfası doğrudan açıldığında veya güvenilir form bağlantısı bulunmadığında medya aktarımını reddeder. Galeri veya Dosyalar'dan seçim arayüzü bulunmaz; yalnızca o kamera oturumunda çekilen yeni medya aktarılır.

## Kamera arayüzündeki dosya sınırları

- Fotoğraf için en fazla 5 MB.
- Video için en fazla 30 saniye ve 15 MB.
- Tarayıcı desteğine göre MP4 veya WebM video kaydı.
- Video kaydında mikrofon izni alınamazsa sessiz video ile devam etme seçeneği.
- Kamera arayüzü her açılışta tek bir fotoğraf veya video kanıtı üretir. Birden fazla kanıtın yönetimi taşeron formundaki akışa aittir.

Bu sınırlar kamera arayüzü kaynak kodundaki istemci kontrolleridir; sunucu tarafında ayrıca dosya türü, boyutu, kullanıcı oturumu ve test ilişkisi doğrulanmalıdır.

## Güvenlik ve gizlilik

- Bu depo **public** olduğu için içindeki HTML/JavaScript kaynak kodu herkes tarafından görülebilir.
- Depoya test fotoğrafı, video, kişisel veri, Google Drive bağlantısı, Apps Script dağıtım kimliği veya erişim anahtarı yüklenmemelidir.
- Kamera kaynak kodunun açık olması, çekilen saha medyasının herkese açık olduğu anlamına gelmez.
- Gerçek medya, bu deponun GitHub Pages alanına kaydedilmez. Medyanın güvenliği, açan YEO formunun sunucu tarafındaki doğrulama ve Drive paylaşım ayarlarına bağlıdır.
- Token tek başına kimlik doğrulama yerine geçmez. Sunucu, doğrulanmış kullanıcı oturumu, test ilişkisi, dosya türü/boyutu ve yinelenen gönderim kontrollerini uygulamalıdır.
- Bu depo Google Apps Script kaynak kodunu, canlı test kayıtlarını veya Drive dosyalarını içermez.

## Dağıtım

`.github/workflows/pages.yml` GitHub Pages dağıtımını yürütür. PWA doğrulama betiği, manifest kapsamını GitHub Pages proje yolu altında kontrol eder ve dağıtımdan önce statik yapılandırma hatalarını yakalar.

Gerçek cihaz kamera izinleri, özellikle iOS Safari davranışı, kamera ve mikrofon erişimi için ayrı saha testi gerektirir.