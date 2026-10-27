/**
 * Old URLs (previous version of this site and the current WordPress site at iotek.com.tr) → new paths.
 * server.ts answers these with a 301 so search engines move their ranking to the new URL;
 * app.routes.ts uses the same list for in-app navigation.
 */
export const LEGACY_REDIRECTS: Record<string, string> = {
  'hakkimizda': 'kurumsal/hakkimizda',
  'hizmetler/kamera-sistemleri': 'cozumlerimiz/kamera-sistemleri',
  'hizmetler/haberlesme-sistemleri': 'cozumlerimiz/haberlesme-sistemleri',
  'hizmetler/ses-sistemleri': 'cozumlerimiz/ses-sistemleri',
  'hizmetler/maden-ekipmanlari': 'cozumlerimiz/maden-ekipmanlari',
  'hizmetler/guc-elektronigi': 'cozumlerimiz/guc-elektronigi',
  'hizmetler/kontrol-merkezi': 'cozumlerimiz/kontrol-merkezi',
  'hizmetler/elektrikli-arazi-araci': 'cozumlerimiz/elektrikli-arazi-araci',

  // Current WordPress site URLs
  'cozumlerimiz': 'cozumlerimiz/kamera-sistemleri',
  'hizmetlerimiz': 'sureclerimiz',
  'bize-ulasin': 'iletisim',
  'talep-cozumler': 'iletisim',
  'talep-servis': 'iletisim',
  'talep-insan-kaynaklari': 'iletisim',
  'iocar': 'kurumsal/markalarimiz'
};
