# YEO Saha PWA

YEO taşeron saha test formu ve merkez mühendis paneli için ana ekrana kurulabilir mobil başlatıcı.

- GitHub Pages adresi: https://oguzhanseyhan.github.io/live-camera/mobile/
- Mevcut YEO Apps Script web uygulamasının kayıtlı `/exec` adresi varsayılan olarak hazır gelir; ilk kullanımda URL girmen gerekmez.
- İhtiyaç halinde **YEO bağlantı ayarları** bölümünden başka bir `/exec` adresi kaydedilebilir. **Varsayılanı kullan** seçeneği cihazdaki özel adresi kaldırır.
- Taşeron bağlantısı ana formu açar; merkez bağlantısı aynı dağıtımın `?page=center` adresini açar.
- Kamera kayıt ekranı taşeron formunun içinden açılmaya devam eder.
- PWA kabuğu çevrimdışı açılabilir; test gönderimi ve merkez onay işlemleri internet bağlantısı ister.
- GitHub Actions, her `main` güncellemesinde PWA HTML/JavaScript/manifest dosyalarını statik olarak doğrular. CodeQL ayrıca JavaScript güvenlik analizi yapar.

Bu uygulama mevcut Apps Script ekranlarının yerine geçmez. Taşeron formu, kamera, medya aktarımı, Merkez onay sistemi ve Google E-Tablolar mevcut arka uçta çalışmayı sürdürür.
