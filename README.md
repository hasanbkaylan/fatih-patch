<div align="center">
  <img src="./logo.svg" alt="Fatih Patch Logo" width="110" height="110">
  <h1>Fatih Patch</h1>
  <p><strong>FATİH Etkileşimli Tahtalar için Material Design 3 tasarımlı, dokunmatik dostu tarayıcı paketi</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Sürüm-v1.10.1-1a56db?style=for-the-badge" alt="Sürüm v1.10.1">
    <img src="https://img.shields.io/badge/Violentmonkey-Uyumlu-4c1d95?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="Violentmonkey Uyumlu">
    <img src="https://img.shields.io/badge/Arayüz-Material%20Design%203-0b57d0?style=for-the-badge&logo=materialdesign&logoColor=white" alt="Material Design 3">
    <img src="https://img.shields.io/badge/Platform-Chrome%20%7C%20Edge%20%7C%20Firefox-1f2937?style=for-the-badge" alt="Tarayıcı Desteği">
    <img src="https://img.shields.io/badge/Lisans-GPL%20v3.0-16a34a?style=for-the-badge" alt="GPL v3.0 Lisansı">
  </p>
  <p>
    <a href="https://hasanbkaylan.github.io/fatih-patch/">Kurulum Sitesi</a> •
    <a href="https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js">Betiği Doğrudan Kur</a> •
    <a href="#kurulum">Kurulum Rehberi</a> •
    <a href="#özellikler">Özellikler</a>
  </p>
</div>

## Nedir?

**Fatih Patch**, okullardaki akıllı tahtalarda (Pardus ETAP / Windows) öğretmen ve öğrencilerin web tarayıcısı kullanırken yaşadığı dokunmatik yakınlaştırma bozulmaları, dikkati dağıtan YouTube önerileri, düşük hoparlör sesi, karmaşık dosya aktarımı ve Google Görseller yan paneli gibi sorunları tek bir kullanıcı betiğiyle çözer.

## Özellikler

- **Kaydırılabilir Alt Kontrol Çubuğu ve %500 Ses Artırıcı:** Sola, ortaya ve sağa yumuşak geçişle taşınabilen çubuk üzerinden sesi **%500'e kadar** yükseltin ve tek dokunuşla tam ekrana geçin.
- **YouTube Ders Modu ve Temiz Oynatıcı:** Ana sayfa önerileri, yan video listesi ve yorumları gizler; **Shorts sekmesini korur** ve Shorts videolarında isteğe bağlı **Oto Kaydır** sunar. Oynatıcıda *Ek açıklamalar* ve *Sinematik ışıklandırma* ayarlarını otomatik kapatır, reklamları hızlandırır.
- **Google Görseller Tam Genişlik Önizleyici:** Yan paneli açmadan ve başka siteye yönlendirmeden yüksek kaliteli tam ekran önizleme açar. **İki parmakla kıstırma (pinch-to-zoom)**, çift dokunma ve sürükleme destekler; yalnızca **Ziyaret Et** butonuna basıldığında kaynak siteye gider.
- **QR Kodlu Dosya Paylaşımı:** WhatsApp Web açmaya gerek kalmadan telefon kamerasıyla QR kod okutup 6 haneli kod ile PDF/dosyaları tahtaya aktarmanızı sağlar; SpeedyShare ekranını sadeleştirir.
- **Dokunmatik PDF Açıcı:** Tarayıcıdaki PDF bağlantılarını kaydırmaya ve yakınlaştırmaya uygun özel Material Design 3 görüntüleyicide açar.
- **Kalıcı % Zoom Engeli:** İki parmakla geçici yakınlaştırmayı korurken dokunmatik kaynaklı kalıcı tarayıcı `%` yakınlaştırmasını engeller.
- **Ek Korumalar:** Eski tahtalar için animasyon kapatıcı, çerez onay kutusu susturucu ve yanlışlıkla sekme kapatmayı önleyen sayfa koruma kalkanı içerir.

## Kurulum

### 1. Violentmonkey Eklentisini Kurun
Tahtadaki tarayıcıya **Violentmonkey** eklentisini yükleyin:
- [Chrome / Edge için Violentmonkey](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag)
- [Firefox için Violentmonkey](https://addons.mozilla.org/firefox/addon/violentmonkey/)

### 2. Fatih Patch'i Yükleyin
- [GitHub Pages Kurulum Sayfası](https://hasanbkaylan.github.io/fatih-patch/) üzerinden **Fatih Patch'i Kur / İndir** butonuna tıklayın.
- Veya doğrudan [fatih-patch.user.js](https://raw.githubusercontent.com/hasanbkaylan/fatih-patch/main/fatih-patch.user.js) bağlantısını açıp **Kurulumu onayla** deyin.

### 3. Önerilen Yardımcı Eklentiler
Eski donanımlı tahtalarda en yüksek akıcılık için kurulum ekranındaki tek tık bağlantılarından şu iki eklentiyi de ekleyebilirsiniz:
- [uBlock Origin Lite](https://chromewebstore.google.com/detail/ublock-origin-lite/ddkjiahejlhfcafbddmgiahcphecmpfh) *(Reklam ve izleyici engelleme)*
- [enhanced-h264ify](https://chromewebstore.google.com/detail/enhanced-h264ify/omkfmpieigblcllmkgbflkikinpkodlk) *(Eski GPU'larda akıcı YouTube oynatma)*

## Kullanım İpuçları

- **Gizli Ayarlar Menüsü:** Öğrencilerin ayarları kurcalamaması için ayarlar menüsü tek dokunuşla açılmaz. Açmak için alttaki kontrol çubuğundaki **Ayarlar (dişli çark)** simgesine art arda **7 kez** dokunun.
- **Çubuğu Taşıma:** Alt kontrol çubuğunun solundaki ve sağındaki ok butonlarına basarak çubuğu tahtanın **soluna**, **ortasına** veya **sağına** kaydırabilirsiniz.

## Depo Yapısı

```text
fatih-patch/
├── .github/
│   └── ISSUE_TEMPLATE/
│       └── bug_report.yml  # Hata bildirimi şablonu
├── .gitignore              # Git yoksayma kuralları
├── .prettierrc             # Prettier kod biçimlendirme ayarları
├── CHANGELOG.md            # Sürüm değişiklik günlüğü
├── LICENSE                 # GPL-3.0 açık kaynak lisansı
├── README.md               # Proje dokümantasyonu
├── eslint.config.mjs       # ESLint kod denetim yapılandırması
├── fatih-patch.user.js     # Ana Violentmonkey / Tampermonkey kullanıcı betiği
├── index.html              # GitHub Pages kurulum ve indirme sayfası
├── logo.svg                # Fatih Patch vektörel logosu
└── package.json            # Geliştirici araçları (ESLint / Prettier)
```

## Lisans

Bu proje [GNU General Public License v3.0 (GPL-3.0)](https://www.gnu.org/licenses/gpl-3.0.html) ile açık kaynak olarak sunulmaktadır.
