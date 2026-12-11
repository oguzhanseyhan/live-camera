# YEO Saha PWA

YEO taşeron saha test formu ve merkez mühendis paneline açılan, ana ekrana kurulabilir mobil giriş ekranı.

- GitHub Pages adresi: https://oguzhanseyhan.github.io/live-camera/mobile/
- İlk kullanımda mevcut Apps Script web uygulamasının `/exec` adresini tanımlayın.
- Taşeron bağlantısı mevcut test formunu; Merkez bağlantısı aynı web uygulamasının `?page=center` sayfasını açar.
- Kamera kanıtı, taşeron formunun içinden mevcut canlı kamera arayüzü açılarak çekilmeye devam eder.
- PWA'nın kendi giriş ekranı ve yerel statik varlıkları çevrimdışı açılabilir.
- Test gönderimi, Drive erişimi, mühendis girişi, onay/red ve bildirim işlemleri için internet bağlantısı gerekir.

## Mimari sınır

Bu sürüm mevcut Apps Script uygulamasının yerine geçmez ve mevcut `google.script.run` işlemlerini PWA içine taşımaz. Taşeron ve Merkez bağlantıları mevcut Apps Script sunucusunu yeni sekmede açar. PWA kabuğunun çevrimdışı açılabilmesi, test veya onay işlemlerinin çevrimdışı çalıştığı anlamına gelmez.

## İlk kurulum

1. PWA adresini Chrome veya desteklenen mobil tarayıcıda açın.
2. İlk kurulum bölümüne mevcut Apps Script web uygulaması `/exec` bağlantısını yapıştırıp kaydedin.
3. Taşeron veya Merkez kartını kullanın.
4. Tarayıcının sunduğu uygulamayı yükleme seçeneğiyle ana ekrana ekleyin.

Bağlantı yalnızca o cihazın tarayıcı depolamasında tutulur. Başka cihazlarda ilk kurulumun tekrarlanması gerekir.