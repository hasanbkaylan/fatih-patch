# Değişiklik Günlüğü (Changelog)

Bu dosyada **Fatih Patch** projesindeki önemli değişiklikler sürümlere göre belgelenmektedir.

## [1.11.0]

- Sayfadan çıkma koruması varsayılan olarak kapalı.
- Ses artırıcı, CORS izni olmayan medyaya bağlanmıyor; böylece ses kesilmiyor. Sonradan yüklenen videolara da uygulanıyor.
- Harici kütüphanelere bütünlük kontrolü (SRI) eklendi.

## [1.10.6]

1.10.x serisinin toplu özeti.

- SpeedyShare yerine `al.html` ve `aktar.html` ile çok kanallı dosya aktarımı eklendi; gelen PDF'ler otomatik açılıyor.
- Alt çubuğa **Dosya Al** düğmesi eklendi.
- PDF görüntüleyiciye **Vurgula** ve otomatik tam ekran ayarı eklendi.
- PDF sayfaları artık yalnızca ekrana yakın yaklaşık 15 sayfalık pencerede hazırlanıyor.

## [1.9.0] - 2026-12-13

- PDF Rafı ayrı sayfaya (`raf.html`) taşındı; raf ve görüntüleyici arayüzü yenilendi.
- Akıllı Şekil (çizgi, daire/elips, dikdörtgen, üçgen) eklendi.
- Bekleme yazıları 100'ün üzerine çıkarıldı ve yavaşlatıldı.

## [1.8.0] - 2026-12-13

- PDF Rafı: eklenen PDF'ler ve hazırlanan sayfaları saklanıyor.
- Hazırlık ekranına dönen yazılar eklendi, sayfa çözünürlüğü düşürüldü.

## [1.7.2] - 2026-12-13

- PDF sayfalarının tümü açılışta ilerleme çubuğuyla hazırlanıyor.
- "PDF Aç" düğmesi ikona dönüştürüldü.

## [1.7.1] - 2026-12-13

- PDF sayfaları bir kez resme çevrilip önbelleğe alınıyor; kaydırma ve yakınlaştırmadaki donma azaltıldı.

## [1.7.0] - 2026-12-13

- Alt çubuğa "PDF Aç" düğmesi eklendi.
- PDF görüntüleyiciye kalem, fosforlu kalem, silgi, geri alma, iki parmakla yakınlaştırma, sayfaya atlama ve kalınan sayfayı hatırlama eklendi.

## [1.6.7] - 2026-12-11

### İyileştirmeler ve Düzeltmeler
- `README.md` içindeki sürüm rozeti `v1.6.7` ile eşitlendi ve doğrudan kurulum bağlantısı `raw.githubusercontent.com` adresine yönlendirildi.
- `fatih-patch.user.js` içindeki `@namespace` alanı depo adresiyle (`https://github.com/hasanbkaylan/fatih-patch`) güncellendi.
- Geliştirme araçları (`eslint.config.mjs`, `.prettierrc`, `package.json`), `.gitignore` ve GitHub hata bildirimi şablonu (`.github/ISSUE_TEMPLATE/bug_report.yml`) eklendi.

### Mevcut Paket Özellikleri
- Kaydırılabilir Material Design 3 alt kontrol çubuğu ve %500 ses artırıcı
- YouTube Ders Modu, Temiz Oynatıcı, reklam hızlandırıcı ve isteğe bağlı Shorts Oto Kaydırıcı
- İki parmakla kıstırma ve çift dokunma destekli Google Görseller tam ekran önizleyici
- QR kodlu dosya paylaşımı (SpeedyShare sadeleştirmesi)
- Dokunmatik uyumlu Material Design 3 PDF açıcı
- Kalıcı `%` yakınlaştırma engeli, çerez susturucu, animasyon kapatıcı ve sayfa koruma kalkanı
