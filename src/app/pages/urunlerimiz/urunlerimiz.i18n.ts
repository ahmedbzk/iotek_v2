import { ProductCategoryId, ProductGroupId } from './urunlerimiz.data';

interface ProductText {
  desc: string;
  /** Overrides the catalog name when the name itself needs translating */
  name?: string;
}

const tr = {
  banner: {
    title: 'Ürünlerimiz',
    subtitle: 'Altyapıdan güvenliğe, uçtan uca teknoloji'
  },
  sidebarTitle: 'Ürün Kategorileri',
  allProducts: 'Tüm Ürünler',
  productCount: (n: number) => `${n} ürün`,
  groups: {
    'ses-sistemleri': 'Ses Sistemleri',
    'maden-ekipmani': 'Maden Ekipmanı'
  } as Record<ProductGroupId, string>,
  toggleGroup: (group: string) => `${group} alt kategorilerini aç/kapat`,
  categories: {
    sql: { name: 'SQL Serisi', group: 'Ses Sistemi' },
    of: { name: 'OF Serisi', group: 'Ses Sistemi' },
    petek: { name: 'PETEK Serisi', group: 'Ses Sistemi' },
    mkl: { name: 'Madenci Kafa Lambası', group: 'Maden Ekipmanı' },
    maa: { name: 'Maden Aydınlatma', group: 'Maden Ekipmanı' }
  } as Record<ProductCategoryId, { name: string; group: string }>,
  products: {
    'sql-4400': { desc: 'Class-AB amplifikatör' },
    'sql-4200': { desc: 'SQL serisi amplifikatör' },
    'of-1': { desc: 'Subwoofer amplifikatörü' },
    'of-2': { desc: 'Stereo amplifikatör' },
    'of-4': { desc: 'Class-AB (Bias A), 4 kanallı stereo amplifikatör' },
    'petek-stereo': { desc: 'Stereo amplifikatör' },
    'petek-mono-block': { desc: 'Mono block amplifikatör' },
    'mkl-01': { desc: 'Yer altı maden ocakları için madenci kafa lambası' },
    'sarjli-yer-alti-led': { desc: 'Yer altı maden sahaları için şarjlı LED aydınlatma armatürü' }
  } as Record<string, ProductText>,
  viewOnBeeses: 'Beeses\'te İncele',
  datasheet: 'Teknik Föy (PDF)',
  requestQuote: 'Teklif Alın',
  externalHint: 'beesesaudio.com yeni sekmede açılır',
  beeses: {
    badge: 'Grup Şirketimiz',
    title: 'Ses sistemi ürünlerimiz Beeses Audio markasıyla üretilmektedir',
    text: 'SQL, OF ve PETEK serisi amplifikatörlerin güncel teknik detayları, kullanım kılavuzları ve garanti işlemleri için Beeses Audio web sitesini ziyaret edebilirsiniz.',
    cta: 'beesesaudio.com\'u Ziyaret Edin'
  },
  cta: {
    title: 'Projenize uygun ürünü birlikte seçelim',
    text: 'Ürün seçimi, toplu sipariş ve teknik destek için mühendislik ekibimizle iletişime geçin.',
    button: 'Bize Ulaşın'
  }
};

const en: typeof tr = {
  banner: {
    title: 'Products',
    subtitle: 'End-to-end technology, from infrastructure to security'
  },
  sidebarTitle: 'Product Categories',
  allProducts: 'All Products',
  productCount: (n: number) => `${n} ${n === 1 ? 'product' : 'products'}`,
  groups: {
    'ses-sistemleri': 'Sound Systems',
    'maden-ekipmani': 'Mining Equipment'
  },
  toggleGroup: (group: string) => `Expand/collapse ${group} subcategories`,
  categories: {
    sql: { name: 'SQL Series', group: 'Sound System' },
    of: { name: 'OF Series', group: 'Sound System' },
    petek: { name: 'PETEK Series', group: 'Sound System' },
    mkl: { name: 'Miner Cap Lamp', group: 'Mining Equipment' },
    maa: { name: 'Mining Lighting', group: 'Mining Equipment' }
  },
  products: {
    'sql-4400': { desc: 'Class-AB amplifier' },
    'sql-4200': { desc: 'SQL series amplifier' },
    'of-1': { desc: 'Subwoofer amplifier' },
    'of-2': { desc: 'Stereo amplifier' },
    'of-4': { desc: 'Class-AB (Bias A), 4-channel stereo amplifier' },
    'petek-stereo': { desc: 'Stereo amplifier' },
    'petek-mono-block': { desc: 'Mono block amplifier' },
    'mkl-01': { desc: 'Miner cap lamp for underground mines' },
    'sarjli-yer-alti-led': {
      name: 'Rechargeable Underground LED Luminaire',
      desc: 'Rechargeable LED luminaire for underground mining sites'
    }
  },
  viewOnBeeses: 'View on Beeses',
  datasheet: 'Datasheet (PDF)',
  requestQuote: 'Request a Quote',
  externalHint: 'opens beesesaudio.com in a new tab',
  beeses: {
    badge: 'Our Group Company',
    title: 'Our sound system products are manufactured under the Beeses Audio brand',
    text: 'For up-to-date technical details, user manuals and warranty services for the SQL, OF and PETEK series amplifiers, visit the Beeses Audio website.',
    cta: 'Visit beesesaudio.com'
  },
  cta: {
    title: 'Let\'s choose the right product for your project',
    text: 'Contact our engineering team for product selection, volume orders and technical support.',
    button: 'Contact Us'
  }
};

export const URUNLERIMIZ_I18N = { tr, en };
