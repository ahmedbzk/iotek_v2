import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LEGACY_REDIRECTS } from './seo/redirects';
import { localizePath } from './i18n/paths';

// Solution pages share one component; `data.slug` is bound to its `slug` input (withComponentInputBinding)
const loadSolutionDetail = () =>
  import('./components/shared/solution-detail/solution-detail.component').then(m => m.SolutionDetailComponent);

// Turkish title/description go in `title` and `data.description`, English ones in
// `data.titleEn` and `data.descriptionEn` (see I18nTitleStrategy, which also sets the SEO meta tags).
// Each page is listed once with its Turkish path; the English route (/en/...) is generated from i18n/paths.ts.
const pages: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'İotek Teknoloji - Güvenli altyapılar, akıllı çözümler.',
    data: {
      titleEn: 'Iotek Technology - Secure infrastructure, smart solutions.',
      description: 'Kamera, ses ve haberleşme sistemleri, maden ekipmanları, güç elektroniği ve kontrol merkezi alanlarında uçtan uca mühendislik çözümleri. İstanbul.',
      descriptionEn: 'End-to-end engineering solutions in camera, sound and communication systems, mining equipment, power electronics and control centers. Istanbul, Türkiye.'
    }
  },
  {
    path: 'urunlerimiz',
    loadComponent: () => import('./pages/urunlerimiz/urunlerimiz.component').then(m => m.UrunlerimizComponent),
    title: 'Ürünlerimiz | İotek Teknoloji',
    data: {
      titleEn: 'Products | Iotek Technology',
      description: 'Beeses Audio SQL, OF ve PETEK serisi amplifikatörler, madenci kafa lambası ve yer altı LED aydınlatma ürünleri. Teknik föyler ve ürün detayları.',
      descriptionEn: 'Beeses Audio SQL, OF and PETEK series amplifiers, miner cap lamps and underground LED lighting. Datasheets and product details.'
    }
  },
  {
    path: 'kurumsal/hakkimizda',
    loadComponent: () => import('./pages/kurumsal/hakkimizda/hakkimizda.component').then(m => m.HakkimizdaComponent),
    title: 'Hakkımızda | İotek Teknoloji',
    data: {
      titleEn: 'About Us | Iotek Technology',
      description: '10 yılı aşkın deneyimiyle İotek Teknoloji; güvenlik, iletişim ve endüstriyel altyapı projelerinde güvenilir çözüm ortağınız.',
      descriptionEn: 'With over 10 years of experience, Iotek Technology is your trusted partner for security, communication and industrial infrastructure projects.'
    }
  },
  {
    path: 'kurumsal/markalarimiz',
    loadComponent: () => import('./pages/kurumsal/markalarimiz/markalarimiz.component').then(m => m.MarkalarimizComponent),
    title: 'Markalarımız | İotek Teknoloji',
    data: {
      titleEn: 'Our Brands | Iotek Technology',
      description: 'İotek Teknoloji grup şirketleri: Beeses Audio ses teknolojileri, Piltek Elektronik güç elektroniği ve IOCAR elektrikli araç çözümleri.',
      descriptionEn: 'Iotek Technology group companies: Beeses Audio sound technologies, Piltek Elektronik power electronics and IOCAR electric vehicle solutions.'
    }
  },
  {
    path: 'iletisim',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'İletişim | İotek Teknoloji',
    data: {
      titleEn: 'Contact | Iotek Technology',
      description: 'Projeleriniz, teklif talepleriniz ve teknik destek için İotek Teknoloji ile iletişime geçin. Esenler, İstanbul.',
      descriptionEn: 'Contact Iotek Technology for your projects, quotation requests and technical support. Esenler, Istanbul.'
    }
  },

  // Çözümlerimiz Rotaları
  {
    path: 'cozumlerimiz/kamera-sistemleri',
    loadComponent: loadSolutionDetail,
    title: 'Kamera Sistemleri | İotek Teknoloji',
    data: {
      slug: 'kamera-sistemleri',
      titleEn: 'Camera Systems | Iotek Technology',
      description: 'IP tabanlı, ölçeklenebilir kamera altyapıları ve yapay zekâ destekli video analitiği ile tesislerinizi uçtan uca güvence altına alın.',
      descriptionEn: 'Secure your facilities end to end with scalable IP-based camera infrastructure and AI-powered video analytics.'
    }
  },
  {
    path: 'cozumlerimiz/haberlesme-sistemleri',
    loadComponent: loadSolutionDetail,
    title: 'Haberleşme Sistemleri | İotek Teknoloji',
    data: {
      slug: 'haberlesme-sistemleri',
      titleEn: 'Communication Systems | Iotek Technology',
      description: 'Saha ve merkez arasında kesintisiz ses ve veri iletişimi için kurumsal haberleşme sistemleri ve telsiz altyapıları.',
      descriptionEn: 'Enterprise communication systems and radio infrastructure for uninterrupted voice and data between the field and headquarters.'
    }
  },
  {
    path: 'cozumlerimiz/ses-sistemleri',
    loadComponent: loadSolutionDetail,
    title: 'Ses Sistemleri | İotek Teknoloji',
    data: {
      slug: 'ses-sistemleri',
      titleEn: 'Sound Systems | Iotek Technology',
      description: 'Beeses Audio amplifikatörleriyle endüstriyel ses dağıtımı, EN 54 sertifikalı acil anons ve profesyonel ses sistemleri. Fabrika, tesis ve kampüsler için.',
      descriptionEn: 'Industrial audio distribution, EN 54 certified emergency voice evacuation and professional sound systems with Beeses Audio amplifiers for factories and campuses.'
    }
  },
  {
    path: 'cozumlerimiz/maden-ekipmanlari',
    loadComponent: loadSolutionDetail,
    title: 'Maden Ekipmanları | İotek Teknoloji',
    data: {
      slug: 'maden-ekipmanlari',
      titleEn: 'Mining Equipment | Iotek Technology',
      description: 'Yer altı ve açık ocak madencilik için güvenli ve dayanıklı iletişim, madenci kafa lambası, LED aydınlatma ve izleme ekipmanları.',
      descriptionEn: 'Safe, rugged communication equipment, miner cap lamps, LED lighting and monitoring solutions for underground and open-pit mining.'
    }
  },
  {
    path: 'cozumlerimiz/guc-elektronigi',
    loadComponent: loadSolutionDetail,
    title: 'Güç Elektroniği | İotek Teknoloji',
    data: {
      slug: 'guc-elektronigi',
      titleEn: 'Power Electronics | Iotek Technology',
      description: 'Endüstriyel tesisler için verimli ve güvenilir güç elektroniği, enerji dönüşüm ve kesintisiz güç çözümleri.',
      descriptionEn: 'Efficient, reliable power electronics, energy conversion and uninterruptible power solutions for industrial facilities.'
    }
  },
  {
    path: 'cozumlerimiz/kontrol-merkezi',
    loadComponent: loadSolutionDetail,
    title: 'Kontrol Merkezi Çözümleri | İotek Teknoloji',
    data: {
      slug: 'kontrol-merkezi',
      titleEn: 'Control Center Solutions | Iotek Technology',
      description: 'Tüm sistemlerinizi tek merkezden izleyip yönetebileceğiniz entegre kontrol merkezi ve operasyon odası çözümleri.',
      descriptionEn: 'Integrated control center and operations room solutions to monitor and manage all your systems from one place.'
    }
  },
  {
    path: 'cozumlerimiz/elektrikli-arazi-araci',
    loadComponent: loadSolutionDetail,
    title: 'Elektrikli Arazi Aracı | İotek Teknoloji',
    data: {
      slug: 'elektrikli-arazi-araci',
      titleEn: 'Electric Off-Road Vehicle | Iotek Technology',
      description: 'Zorlu saha koşulları için sıfır emisyonlu, 4x4 çekişli, modüler elektrikli arazi aracı çözümleri. Grup şirketimiz IOCAR Electrical ile.',
      descriptionEn: 'Zero-emission, 4x4, modular electric off-road vehicle solutions for demanding field conditions, with our group company IOCAR Electrical.'
    }
  },

  // Süreçlerimiz Rotası (Süreçler)
  {
    path: 'sureclerimiz',
    loadComponent: () => import('./pages/sureclerimiz/sureclerimiz.component').then(m => m.SureclerimizComponent),
    title: 'Hizmetlerimiz | İotek Teknoloji',
    data: {
      titleEn: 'Our Services | Iotek Technology',
      description: 'İhtiyaç analizinden projelendirme, kurulum, devreye alma ve bakım-onarıma kadar uçtan uca mühendislik hizmetlerimiz.',
      descriptionEn: 'Our end-to-end engineering services, from needs analysis and project design to installation, commissioning, maintenance and repair.'
    }
  },

  // Yasal Sayfalar
  {
    path: 'gizlilik-politikasi',
    loadComponent: () => import('./pages/legal/legal.component').then(m => m.LegalComponent),
    title: 'Gizlilik Politikası | İotek Teknoloji',
    data: {
      titleEn: 'Privacy Policy | Iotek Technology',
      description: 'İotek Teknoloji gizlilik politikası: KVKK kapsamında kişisel verilerinizin nasıl işlendiği ve haklarınız.',
      descriptionEn: 'Iotek Technology privacy policy: how your personal data is processed under KVKK and your rights.',
      doc: 'privacy'
    }
  },
  {
    path: 'kullanim-kosullari',
    loadComponent: () => import('./pages/legal/legal.component').then(m => m.LegalComponent),
    title: 'Kullanım Koşulları | İotek Teknoloji',
    data: {
      titleEn: 'Terms of Use | Iotek Technology',
      description: 'İotek Teknoloji web sitesinin kullanım koşulları: içeriklerin kullanımı, fikri mülkiyet hakları, sorumluluk sınırları ve harici bağlantılar.',
      descriptionEn: 'Terms of use for the Iotek Technology website: use of content, intellectual property rights, limitation of liability and external links.',
      doc: 'terms'
    }
  }
];

const notFound = (path: string) => ({
  path,
  loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent),
  title: '404 - Sayfa Bulunamadı | İotek Teknoloji',
  data: {
    notFound: true,
    titleEn: '404 - Page Not Found | Iotek Technology',
    description: 'Aradığınız sayfa bulunamadı.',
    descriptionEn: 'The page you are looking for could not be found.'
  }
});

export const routes: Routes = [
  ...pages,
  ...pages.map(page => ({ ...page, path: localizePath(page.path!, 'en').slice(1) })),

  // Old URLs; the server answers these with a 301 before Angular renders
  ...Object.entries(LEGACY_REDIRECTS).map(([path, redirectTo]) => ({ path, redirectTo, pathMatch: 'full' as const })),

  { path: 'en', children: [notFound('**')] }, // unknown /en/... URLs: English 404
  notFound('**')
];
