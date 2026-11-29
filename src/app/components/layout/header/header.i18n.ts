export interface NavItem {
  label: string;
  route?: string;
  /** External link, opened in a new tab */
  href?: string;
  fragment?: string;
  children?: NavItem[];
}

const tr = {
  nav: [
    { label: 'Ana Sayfa', route: '/' },
    {
      label: 'Kurumsal',
      children: [
        { label: 'Hakkımızda', route: '/kurumsal/hakkimizda' },
        { label: 'Markalarımız', route: '/kurumsal/markalarimiz' }
      ]
    },
    {
      label: 'Çözümlerimiz',
      children: [
        { label: 'Kamera Sistemleri', route: '/cozumlerimiz/kamera-sistemleri' },
        { label: 'Ses Sistemleri', route: '/cozumlerimiz/ses-sistemleri' },
        { label: 'Haberleşme Sistemleri', route: '/cozumlerimiz/haberlesme-sistemleri' },
        { label: 'Maden Ekipmanları', route: '/cozumlerimiz/maden-ekipmanlari' },
        { label: 'Güç Elektroniği', route: '/cozumlerimiz/guc-elektronigi' },
        { label: 'Elektrikli Arazi Aracı', route: '/cozumlerimiz/elektrikli-arazi-araci' },
        { label: 'Kontrol Merkezi Çözümleri', route: '/cozumlerimiz/kontrol-merkezi' }
      ]
    },
    {
      label: 'Hizmetlerimiz',
      children: [
        { label: 'İhtiyaç Analizi', route: '/sureclerimiz', fragment: 'ihtiyac-analizi' },
        { label: 'Projelendirme', route: '/sureclerimiz', fragment: 'projelendirme' },
        { label: 'Uygulama & Kurulum', route: '/sureclerimiz', fragment: 'uygulama-kurulum' },
        { label: 'Devreye Alma', route: '/sureclerimiz', fragment: 'devreye-alma' },
        { label: 'Bakım - Onarım', route: '/sureclerimiz', fragment: 'bakim-onarim' }
      ]
    },
    {
      label: 'Ürünlerimiz',
      children: [
        {
          label: 'Ses Sistemleri', route: '/urunlerimiz', fragment: 'ses-sistemleri',
          children: [
            { label: 'SQL Serisi', route: '/urunlerimiz', fragment: 'sql' },
            { label: 'OF Serisi', route: '/urunlerimiz', fragment: 'of' },
            { label: 'PETEK Serisi', route: '/urunlerimiz', fragment: 'petek' }
          ]
        },
        {
          label: 'Maden Ekipmanı', route: '/urunlerimiz', fragment: 'maden-ekipmani',
          children: [
            { label: 'Madenci Kafa Lambası', route: '/urunlerimiz', fragment: 'mkl' },
            { label: 'Maden Aydınlatma', route: '/urunlerimiz', fragment: 'maa' }
          ]
        }
      ]
    },
    { label: 'Bize Ulaşın', route: '/iletisim' }
  ] as NavItem[],
  logoAlt: 'İotek Teknoloji',
  cta: 'İletişime Geç',
  toggleMenu: 'Menüyü Aç/Kapat',
  close: 'Kapat',
  langLabel: 'Dil seçimi',
  menuLabel: 'Site menüsü',
  langNames: { tr: 'Türkçe', en: 'English' },
  contactTitle: 'Bize ulaşın',
  hours: 'Hafta içi 08:00–18:00',
  allInGroup: (group: string) => `Tüm ${group}`
};

const en: typeof tr = {
  nav: [
    { label: 'Home', route: '/' },
    {
      label: 'Corporate',
      children: [
        { label: 'About Us', route: '/kurumsal/hakkimizda' },
        { label: 'Our Brands', route: '/kurumsal/markalarimiz' }
      ]
    },
    {
      label: 'Solutions',
      children: [
        { label: 'Camera Systems', route: '/cozumlerimiz/kamera-sistemleri' },
        { label: 'Sound Systems', route: '/cozumlerimiz/ses-sistemleri' },
        { label: 'Communication Systems', route: '/cozumlerimiz/haberlesme-sistemleri' },
        { label: 'Mining Equipment', route: '/cozumlerimiz/maden-ekipmanlari' },
        { label: 'Power Electronics', route: '/cozumlerimiz/guc-elektronigi' },
        { label: 'Electric Off-Road Vehicle', route: '/cozumlerimiz/elektrikli-arazi-araci' },
        { label: 'Control Center Solutions', route: '/cozumlerimiz/kontrol-merkezi' }
      ]
    },
    {
      label: 'Services',
      children: [
        { label: 'Needs Analysis', route: '/sureclerimiz', fragment: 'ihtiyac-analizi' },
        { label: 'Project Design', route: '/sureclerimiz', fragment: 'projelendirme' },
        { label: 'Implementation & Installation', route: '/sureclerimiz', fragment: 'uygulama-kurulum' },
        { label: 'Commissioning', route: '/sureclerimiz', fragment: 'devreye-alma' },
        { label: 'Maintenance & Repair', route: '/sureclerimiz', fragment: 'bakim-onarim' }
      ]
    },
    {
      label: 'Products',
      children: [
        {
          label: 'Sound Systems', route: '/urunlerimiz', fragment: 'ses-sistemleri',
          children: [
            { label: 'SQL Series', route: '/urunlerimiz', fragment: 'sql' },
            { label: 'OF Series', route: '/urunlerimiz', fragment: 'of' },
            { label: 'PETEK Series', route: '/urunlerimiz', fragment: 'petek' }
          ]
        },
        {
          label: 'Mining Equipment', route: '/urunlerimiz', fragment: 'maden-ekipmani',
          children: [
            { label: 'Miner Cap Lamp', route: '/urunlerimiz', fragment: 'mkl' },
            { label: 'Mining Lighting', route: '/urunlerimiz', fragment: 'maa' }
          ]
        }
      ]
    },
    { label: 'Contact Us', route: '/iletisim' }
  ],
  logoAlt: 'Iotek Technology',
  cta: 'Get in Touch',
  toggleMenu: 'Toggle menu',
  close: 'Close',
  langLabel: 'Language',
  menuLabel: 'Site menu',
  langNames: { tr: 'Türkçe', en: 'English' },
  contactTitle: 'Get in touch',
  hours: 'Weekdays 08:00–18:00',
  allInGroup: (group: string) => `All ${group}`
};

export const HEADER_I18N = { tr, en };
