# YEO Canlı Saha Kanıtı

Bu depo, YEO taşeron test formundan açılması planlanan canlı kamera arayüzünü barındırır.

## Güvenlik ve gizlilik

- Bu GitHub deposu **public** olduğu için içindeki HTML/JavaScript kaynak kodu herkes tarafından görülebilir.
- Depoya test fotoğrafı, video, kişisel veri, Google Drive bağlantısı veya erişim anahtarı yüklenmemelidir.
- Kamera sayfasının kaynak kodunun açık olması, çekilen fotoğraf ve videoların açık olduğu anlamına gelmez.
- Fotoğraf/video dosyaları bu depoya kaydedilmez. Tasarlanan akışta medya, ana taşeron formuna `postMessage` ile aktarılır; ana formun Apps Script tarafında güvenli şekilde Drive'a kaydetmesi gerekir.
- **Önemli:** Bu sürüm tek başına üretime hazır değildir. Apps Script tarafında `CAMERA_READY`, `GPS_RESULT`, `MEDIA_FILE`, `MEDIA_TRANSFER_COMPLETE` mesajlarını doğrulayan, dosyaları özel Drive klasörüne kaydeden ve `MEDIA_ACK` / `FINALIZE_ACK` yanıtlarını veren entegrasyon tamamlanmadan gerçek saha verisiyle kullanılmamalıdır.
- Gerçek kullanımdan önce sunucu tarafında test kimliği, tek kullanımlık token, kaynak origin, dosya boyutu/türü, kullanıcı yetkisi ve tekrar gönderim kontrolleri yapılmalıdır. Token tek başına kimlik doğrulama yerine geçmez.

## İçerik

- `index.html`: Kamera/mikrofon izniyle yeni fotoğraf ve video kaydı alan arayüz.
- `.github/workflows/pages.yml`: GitHub Pages dağıtım iş akışı.

## Sınırlar

- En fazla 10 medya öğesi.
- Video başına en fazla 90 saniye ve 50 MB.
- En az bir fotoğraf ve bir video gerekir.
- Galeri/dosya seçimi arayüzü bulunmaz.
- Tarayıcı ve cihaz desteği değişebilir; özellikle iOS Safari üzerinde gerçek cihaz testi gerekir.
