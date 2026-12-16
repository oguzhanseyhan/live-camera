# YEO Saha PWA

Ana uygulama bağlantısı: https://oguzhanseyhan.github.io/live-camera/mobile/

YEO PWA ana ekranı ve Apps Script taşeron/merkez ekranları aynı yüksek çözünürlüklü Pexels fotoğrafını kullanır. Fotoğraf Pexels'te ücretsiz kullanıma açık olarak yayımlanmıştır; fotoğrafçı Quang Nguyen Vinh'tir.

Fotoğraf: https://images.pexels.com/photos/35105427/pexels-photo-35105427.jpeg?cs=srgb&dl=pexels-quang-nguyen-vinh-222549-35105427.jpg&fm=jpg

Ana taşeron ve merkez bağlantıları ayrı sekme açmak yerine aynı sekmede / mevcut uygulama penceresinde açılacak şekilde ayarlanmıştır. Apps Script ayrı bir alan adında bulunduğundan, iOS veya bazı tarayıcılar kapsam dışı gezinmeyi kendi tarayıcı yüzeyinde gösterebilir. Bunun tüm cihazlarda tamamen engellenmesi için uygulamanın Apps Script'ten bağımsız, aynı kök alan adı altında yeniden düzenlenmesi gerekir.

Test ve onay işlemleri mevcut Google Apps Script, Drive ve E-Tablolar sisteminde devam eder.


YEO ana ekranı aynı sayfaya tekrar tekrar tıklanmasını engeller ve tıklamada anında açılış durumu gösterir. Form/merkez sayfalarının gerçek yanıt süresi Apps Script sunucusu ve ağ bağlantısına bağlıdır; R5.7 ayrıca bu sayfalardaki gereksiz sunucu okumalarını azaltır.
