# Iotek Teknoloji Web Sitesi

Iotek Teknoloji kurumsal web sitesi. Angular 17 (standalone component'ler) ile yazılmıştır; tüm sayfalar build sırasında statik HTML olarak üretilir (prerender); Türkçe ve İngilizce içerik sunar.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm start` | Geliştirme sunucusu: http://localhost:4200 |
| `npm run build` | Prod build `dist/iotek_v2/` altına; tüm sayfalar prerender edilir |

## Sunucuya çıkış (Windows / Plesk / IIS + PHP, Cloudflare arkasında)

İletişim formları PHP (PHPMailer) ile mail gönderdiği için site, PHP açık bir hostinge statik olarak yüklenir. Canlı hosting Windows + Plesk (IIS):

1. Plesk → PHP Settings: **PHP support** açık olmalı (7.4 veya üstü).
2. `npm run build`
3. `dist/iotek_v2/browser/` klasörünün **içeriğini** `httpdocs/` altına yükleyin (`web.config` ve `api/.user.ini` dahil).
4. `src/api/config.example.php` dosyasını kopyalayıp SMTP bilgileriyle doldurun ve sunucuda **`httpdocs`'un bir üst klasörüne** `iotek-mail-config.php` adıyla koyun (ör. `D:\vhosts\iotek.com.tr\iotek-mail-config.php`). Alternatif: `httpdocs/api/config.php`. Bu dosya git'e ve build'e girmez.
5. Formdan deneme mesajı gönderin. Gelmezse hata nedeni PHP error log'unda (Plesk → Logs) `[contact]` ile başlar.

`src/web.config` (IIS URL Rewrite) şunları yapar: http/www → https://iotek.com.tr 301, sondaki `/` kaldırma, eski adreslerin 301 yönlendirmesi (`src/app/seo/redirects.ts` ile senkron tutulmalı), prerender edilmiş sayfaların sunulması, `/api` altında yalnızca `contact.php`'ye erişim, TR/EN 404 sayfası (gerçek 404 kodu), önbellek ve güvenlik başlıkları.

Cloudflare: SSL modu şu an **Flexible** (sunucuda sertifika yok). İleride Cloudflare Origin Certificate Plesk'e kurulup **Full (strict)**'e geçilmesi önerilir. `contact.php` ziyaretçi IP'sini, istek gerçekten Cloudflare IP'lerinden geliyorsa `CF-Connecting-IP` başlığından alır (hız sınırı için).

Sunucuya `dist/iotek_v2/browser/` dışında bir şey yüklenmez; `dist/iotek_v2/server/` sadece prerender için üretilir.

## İletişim formu (PHPMailer)

- Ana sayfadaki ve Bize Ulaşın sayfasındaki form aynı component'i (`components/shared/contact-form`) kullanır ve `/api/contact.php`'ye gönderir. Mailde formun hangi sayfadan gönderildiği de yazar.
- `src/api/contact.php`: sunucu tarafı doğrulama (formdaki kurallarla aynı), sadece gerçek PDF eki (en fazla 10 MB), honeypot, IP başına hız sınırı (varsayılan 10 dakikada 5), başka sitelerden gönderimi reddetme. Mail kendi SMTP hesabımızdan gider, "Yanıtla" ziyaretçiye gider.
- PHPMailer `src/api/lib/PHPMailer/` içinde (v7.2.0, composer gerekmez).
- Konu listesi `contact-form.i18n.ts` (`SUBJECT_VALUES`) ve `contact.php` (`SUBJECTS`) içinde aynı olmalı.
- `npm start` ile geliştirmede PHP çalışmadığı için gönderim sadece simüle edilir (konsola yazar).
- İsteğe bağlı: config'te `auto_reply => true` ziyaretçiye kendi dilinde "mesajınızı aldık" maili gönderir.

## Proje yapısı

```
src/app/
  app.routes.ts          Rotalar, sayfa başlıkları ve TR/EN meta açıklamaları
  i18n/                  Dil servisi (TR/EN), TR↔EN adres eşlemesi (paths.ts), localize pipe ve SEO meta/hreflang etiketlerini yöneten başlık stratejisi
  components/layout/     Header (dil seçici dahil), footer, page-banner
  components/shared/     contact-form (paylaşılan iletişim formu), solution-detail (çözüm sayfaları)
  data/solutions.data.ts 7 çözüm sayfasının TR/EN içeriği
  pages/                 Sayfalar; ürün kataloğu pages/urunlerimiz/urunlerimiz.data.ts içinde
  services/              contact.service.ts (form gönderimi)
src/assets/              Görseller, ürün görselleri ve teknik föyler (datasheets/)
src/robots.txt, src/sitemap.xml
```

## Çoklu dil (TR/EN)

- Her component'in yanında bir `*.i18n.ts` sözlüğü vardır: `const tr = {...}; const en: typeof tr = {...}`. `en` sözlüğünde eksik bir anahtar derleme hatası verir.
- Component içinde `t = localized(SOZLUK)`, template'te `{{ t().anahtar }}` kullanılır.
- Dil URL'den gelir: Türkçe sayfalar kökte (`/iletisim`), İngilizce sayfalar `/en` altında İngilizce adreslerle (`/en/contact`). Her iki dil ayrı ayrı prerender edilir ve Google tarafından indekslenir; sayfalar birbirine `hreflang` ile bağlıdır.
- TR → EN adres eşlemesi `i18n/paths.ts` (`EN_PATHS`) içindedir. Koddaki linkler her zaman Türkçe yolu kullanır ve `localize` pipe'ından geçer: `[routerLink]="'/iletisim' | localize"`. Dil değiştirici, aynı sayfanın diğer dildeki adresine gider.
- Sayfa başlığı ve meta açıklamaları rotalardaki `title` / `data.description` (TR) ve `data.titleEn` / `data.descriptionEn` (EN) alanlarından gelir.

## Yeni içerik ekleme

- **Ürün:** `pages/urunlerimiz/urunlerimiz.data.ts` dosyasına ürünü, `urunlerimiz.i18n.ts` dosyasına TR/EN açıklamasını ekleyin. Görseli `assets/images/products/`, varsa teknik föyü `assets/datasheets/` altına koyun.
- **Sayfa:** `app.routes.ts` içine Türkçe yoluyla, TR/EN başlık ve açıklamalarıyla ekleyin (İngilizce rota otomatik oluşur); İngilizce adresini `i18n/paths.ts` içindeki `EN_PATHS`'e, iki adresi de `src/sitemap.xml` dosyasına ekleyin.
- **Görsel:** JPG/PNG'yi `src/assets` altına koyup `npm run optimize:images` çalıştırın. Görsel WebP'ye çevrilir, uygun boyuta küçültülür ve orijinali silinir; koddaki referansı `.webp` olarak yazın. (`og-image.jpg` ve favicon'lar olduğu gibi kalır.)

## Canlıya almadan önce

- [ ] **İletişim formu:** Sunucuda mail config dosyası oluşturulmalı (yukarıdaki 3. adım) ve test mesajı gönderilmeli. SMTP kullanıcısı ile `from` adresi aynı olmalı; alan adında SPF/DKIM kayıtları açık olmalı, yoksa mailler spam'e düşer.
- [ ] **HTTPS:** HTTPS sorunsuz çalıştığı görüldükten sonra `src/web.config` içindeki `customHeaders` listesine `<add name="Strict-Transport-Security" value="max-age=31536000" />` eklenebilir.
- [ ] **Google Search Console:** Site doğrulanıp `https://iotek.com.tr/sitemap.xml` gönderilmeli. Google Business Profile adres/telefon bilgisi sitedekiyle aynı olmalı.
- [ ] **Yasal metinler:** `pages/legal/legal.i18n.ts` içindeki Gizlilik Politikası ve Kullanım Koşulları genel bir taslaktır; hukuki kontrolden geçirilmeli ve şirketin tam ticari unvanı eklenmeli.
- [ ] **Alan adı:** Site adresi `https://iotek.com.tr` olarak `i18n/i18n-title.strategy.ts` (`SITE_URL`), `src/index.html`, `src/robots.txt` ve `src/sitemap.xml` içinde geçer; farklıysa güncelleyin.
