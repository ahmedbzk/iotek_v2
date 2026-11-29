import type { Lang } from './i18n.service';

/**
 * Turkish pages live at the site root, English pages under /en with English slugs.
 * Turkish path → English path (both without the leading slash). Every page route needs an entry;
 * links in the code always use the Turkish path and go through `localizePath` / the `localize` pipe.
 */
export const EN_PATHS: Record<string, string> = {
  '': 'en',
  'urunlerimiz': 'en/products',
  'kurumsal/hakkimizda': 'en/about-us',
  'kurumsal/markalarimiz': 'en/our-brands',
  'iletisim': 'en/contact',
  'cozumlerimiz/kamera-sistemleri': 'en/solutions/camera-systems',
  'cozumlerimiz/haberlesme-sistemleri': 'en/solutions/communication-systems',
  'cozumlerimiz/ses-sistemleri': 'en/solutions/sound-systems',
  'cozumlerimiz/maden-ekipmanlari': 'en/solutions/mining-equipment',
  'cozumlerimiz/guc-elektronigi': 'en/solutions/power-electronics',
  'cozumlerimiz/kontrol-merkezi': 'en/solutions/control-center',
  'cozumlerimiz/elektrikli-arazi-araci': 'en/solutions/electric-off-road-vehicle',
  'sureclerimiz': 'en/services',
  'gizlilik-politikasi': 'en/privacy-policy',
  'kullanim-kosullari': 'en/terms-of-use'
};

const TR_PATHS: Record<string, string> = Object.fromEntries(
  Object.entries(EN_PATHS).map(([tr, en]) => [en, tr])
);

const clean = (url: string) => url.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');

const isEnglish = (path: string) => path === 'en' || path.startsWith('en/');

/** Language of a URL: everything under /en is English, the rest Turkish */
export function langFromUrl(url: string): Lang {
  return isEnglish(clean(url)) ? 'en' : 'tr';
}

/**
 * The given page's URL in `lang`. Accepts a Turkish or English path, e.g.
 * localizePath('/iletisim', 'en') → '/en/contact', localizePath('/en/contact', 'tr') → '/iletisim'.
 * Unknown paths keep their slug (so a 404 page switches to the 404 of the other language).
 */
export function localizePath(url: string, lang: Lang): string {
  const path = clean(url);
  const tr = TR_PATHS[path] ?? (isEnglish(path) ? path.slice(3) : path);
  if (lang === 'tr') return '/' + tr;
  return '/' + (EN_PATHS[tr] ?? (tr ? `en/${tr}` : 'en'));
}
