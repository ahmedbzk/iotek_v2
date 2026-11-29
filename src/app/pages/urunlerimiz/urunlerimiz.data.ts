// Language-independent product catalog. Category ids double as URL fragments
// (e.g. /urunlerimiz#sql) and match the anchors on the current iotek.com.tr site.

export const BEESES_URL = 'https://beesesaudio.com';

export type ProductCategoryId = 'sql' | 'of' | 'petek' | 'mkl' | 'maa';

/** Top-level product groups; ids double as URL fragments (/urunlerimiz#ses-sistemleri) */
export type ProductGroupId = 'ses-sistemleri' | 'maden-ekipmani';

export interface ProductCategory {
  id: ProductCategoryId;
  code: string;
  group: ProductGroupId;
  /** Brand that manufactures the series; Beeses series link out to beesesaudio.com */
  brand: 'beeses' | 'iotek';
}

export interface ProductGroup {
  id: ProductGroupId;
  code: string;
}

export const PRODUCT_GROUPS: ProductGroup[] = [
  { id: 'ses-sistemleri', code: 'SES' },
  { id: 'maden-ekipmani', code: 'MDN' }
];

export interface Product {
  id: string;
  name: string;
  category: ProductCategoryId;
  image: string;
  /** Local datasheet PDF, when one is available */
  datasheet?: string;
  /** Product page on beesesaudio.com, when the product is listed there */
  beesesUrl?: string;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { id: 'sql', code: 'SQL', group: 'ses-sistemleri', brand: 'beeses' },
  { id: 'of', code: 'OF', group: 'ses-sistemleri', brand: 'beeses' },
  { id: 'petek', code: 'PTK', group: 'ses-sistemleri', brand: 'beeses' },
  { id: 'mkl', code: 'MKL', group: 'maden-ekipmani', brand: 'iotek' },
  { id: 'maa', code: 'MAA', group: 'maden-ekipmani', brand: 'iotek' }
];

export const PRODUCTS: Product[] = [
  {
    id: 'sql-4400',
    name: 'SQL-4400',
    category: 'sql',
    image: 'assets/images/products/sql-4400.webp',
    datasheet: 'assets/datasheets/beeses-sql-4400.pdf',
    beesesUrl: `${BEESES_URL}/products/sql-4400`
  },
  {
    id: 'sql-4200',
    name: 'SQL-4200',
    category: 'sql',
    image: 'assets/images/products/sql-4200.webp',
    datasheet: 'assets/datasheets/beeses-sql-4200.pdf',
    beesesUrl: `${BEESES_URL}/products/sql-4200`
  },
  {
    id: 'of-1',
    name: 'OF-1',
    category: 'of',
    image: 'assets/images/products/of-1.webp',
    datasheet: 'assets/datasheets/beeses-of-1.pdf',
    beesesUrl: `${BEESES_URL}/products/of-1`
  },
  {
    id: 'of-2',
    name: 'OF-2',
    category: 'of',
    image: 'assets/images/products/of-2.webp',
    datasheet: 'assets/datasheets/beeses-of-2.pdf',
    beesesUrl: `${BEESES_URL}/products/of-2`
  },
  {
    id: 'of-4',
    name: 'OF-4',
    category: 'of',
    image: 'assets/images/products/of-4.webp',
    datasheet: 'assets/datasheets/beeses-of-4.pdf',
    beesesUrl: `${BEESES_URL}/products/of-4`
  },
  {
    id: 'petek-stereo',
    name: 'PETEK Stereo',
    category: 'petek',
    image: 'assets/images/products/petek-stereo.webp',
    datasheet: 'assets/datasheets/beeses-petek-stereo.pdf',
    beesesUrl: `${BEESES_URL}/products/petek-stereo`
  },
  {
    id: 'petek-mono-block',
    name: 'PETEK Mono Block',
    category: 'petek',
    image: 'assets/images/products/petek-mono-block.webp',
    datasheet: 'assets/datasheets/beeses-petek-mono-block.pdf',
    beesesUrl: `${BEESES_URL}/products/petek-mono-block`
  },
  {
    id: 'mkl-01',
    name: 'MKL-01',
    category: 'mkl',
    image: 'assets/images/products/mkl-01.webp',
    datasheet: 'assets/datasheets/mkl-01-madenci-kafa-lambasi.pdf'
  },
  {
    id: 'sarjli-yer-alti-led',
    name: 'Şarjlı Yer Altı LED Armatürü',
    category: 'maa',
    image: 'assets/images/products/sarjli-yer-alti-led.webp',
    datasheet: 'assets/datasheets/sarjli-yer-alti-led-armaturu.pdf'
  }
];
