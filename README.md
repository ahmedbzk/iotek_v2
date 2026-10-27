# Iotek Teknoloji Web Sitesi

Iotek Teknoloji kurumsal web sitesi. Angular 17 (standalone component'ler), SSR ve prerender ile çalışır; Türkçe ve İngilizce içerik sunar.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm start` | Geliştirme sunucusu: http://localhost:4200 |
| `npm run build` | Prod build `dist/iotek_v2/` altına; tüm sayfalar prerender edilir |
| `npm run serve:ssr:iotek_v2` | Prod build'i Node/Express SSR sunucusuyla çalıştırır (varsayılan port 4000, `PORT` ile değişir) |

Build sonrası iki yayın seçeneği vardır:

- **Statik hosting:** `dist/iotek_v2/browser/` klasörü tek başına yayınlanabilir; her sayfanın prerender edilmiş HTML'i içindedir.
- **Node sunucusu:** `dist/iotek_v2/` klasörü yüklenip `node server/server.mjs` çalıştırılır.

## Proje yapısı

```
src/app/
  app.routes.ts          Rotalar, sayfa başlıkları ve TR/EN meta açıklamaları
  i18n/                  Dil servisi (TR/EN) ve SEO meta etiketlerini yöneten başlık stratejisi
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
- Seçilen dil tarayıcıda (localStorage) saklanır. Sunucu her zaman Türkçe render eder; tarayıcı, hydration sonrasında kayıtlı dile geçer.
- Her iki dil aynı URL'leri kullanır. Sayfa başlığı ve meta açıklamaları rotalardaki `title` / `data.description` (TR) ve `data.titleEn` / `data.descriptionEn` (EN) alanlarından gelir.

## Yeni içerik ekleme

- **Ürün:** `pages/urunlerimiz/urunlerimiz.data.ts` dosyasına ürünü, `urunlerimiz.i18n.ts` dosyasına TR/EN açıklamasını ekleyin. Görseli `assets/images/products/`, varsa teknik föyü `assets/datasheets/` altına koyun.
- **Sayfa:** `app.routes.ts` içine TR/EN başlık ve açıklamalarıyla ekleyin; `src/sitemap.xml` dosyasını da güncelleyin.

## Canlıya almadan önce

- [ ] **İletişim formu:** `src/app/services/contact.service.ts` içindeki `CONTACT_ENDPOINT` ayarlanmalı. Ayarlanmadığı sürece form doğrulama yapar ve başarı mesajı gösterir, ama **mesaj hiçbir yere gönderilmez**.
- [ ] **Yasal metinler:** `pages/legal/legal.i18n.ts` içindeki Gizlilik Politikası ve Kullanım Koşulları genel bir taslaktır; hukuki kontrolden geçirilmeli ve şirketin tam ticari unvanı eklenmeli.
- [ ] **Alan adı:** Site adresi `https://iotek.com.tr` olarak `i18n/i18n-title.strategy.ts` (`SITE_URL`), `src/index.html`, `src/robots.txt` ve `src/sitemap.xml` içinde geçer; farklıysa güncelleyin.
