import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';

// Solution pages share one component; `data.slug` is bound to its `slug` input (withComponentInputBinding)
const loadSolutionDetail = () =>
  import('./components/shared/solution-detail/solution-detail.component').then(m => m.SolutionDetailComponent);

// Turkish title/description go in `title` and `data.description`, English ones in
// `data.titleEn` and `data.descriptionEn` (see I18nTitleStrategy, which also sets the SEO meta tags)
export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Iotek Teknoloji - Güvenli altyapılar, akıllı çözümler.',
    data: {
      titleEn: 'Iotek Technology - Secure infrastructure, smart solutions.',
      description: 'Iotek Teknoloji; kamera, ses ve haberleşme sistemleri, maden ekipmanları, güç elektroniği, kontrol merkezi ve elektrikli arazi aracı alanlarında uçtan uca mühendislik çözümleri sunar.',
      descriptionEn: 'Iotek Technology delivers end-to-end engineering solutions in camera, sound and communication systems, mining equipment, power electronics, control centers and electric off-road vehicles.'
    }
  },
  {
    path: 'urunlerimiz',
    loadComponent: () => import('./pages/urunlerimiz/urunlerimiz.component').then(m => m.UrunlerimizComponent),
    title: 'Ürünlerimiz | Iotek Teknoloji',
    data: {
      titleEn: 'Products | Iotek Technology',
      description: 'Beeses Audio SQL, OF ve PETEK serisi amplifikatörler, madenci kafa lambası ve yer altı LED aydınlatma ürünleri. Teknik föyler ve ürün detayları.',
      descriptionEn: 'Beeses Audio SQL, OF and PETEK series amplifiers, miner cap lamps and underground LED lighting. Datasheets and product details.'
    }
  },
  {
    path: 'kurumsal/hakkimizda',
    loadComponent: () => import('./pages/kurumsal/hakkimizda/hakkimizda.component').then(m => m.HakkimizdaComponent),
    title: 'Hakkımızda | Iotek Teknoloji',
    data: {
      titleEn: 'About Us | Iotek Technology',
      description: '10 yılı aşkın deneyimiyle Iotek Teknoloji; güvenlik, iletişim ve endüstriyel altyapı projelerinde güvenilir çözüm ortağınız.',
      descriptionEn: 'With over 10 years of experience, Iotek Technology is your trusted partner for security, communication and industrial infrastructure projects.'
    }
  },
  {
    path: 'kurumsal/markalarimiz',
    loadComponent: () => import('./pages/kurumsal/markalarimiz/markalarimiz.component').then(m => m.MarkalarimizComponent),
    title: 'Markalarımız | Iotek Teknoloji',
    data: {
      titleEn: 'Our Brands | Iotek Technology',
      description: 'Iotek Teknoloji grup şirketleri: Beeses Audio ses teknolojileri, Piltek Elektronik güç elektroniği ve IOCAR elektrikli araç çözümleri.',
      descriptionEn: 'Iotek Technology group companies: Beeses Audio sound technologies, Piltek Elektronik power electronics and IOCAR electric vehicle solutions.'
    }
  },
  {
    path: 'iletisim',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent),
    title: 'İletişim | Iotek Teknoloji',
    data: {
      titleEn: 'Contact | Iotek Technology',
      description: 'Projeleriniz, teklif talepleriniz ve teknik destek için Iotek Teknoloji ile iletişime geçin. Esenler, İstanbul.',
      descriptionEn: 'Contact Iotek Technology for your projects, quotation requests and technical support. Esenler, Istanbul.'
    }
  },

  // Çözümlerimiz Rotaları
  {
    path: 'cozumlerimiz/kamera-sistemleri',
    loadComponent: loadSolutionDetail,
    title: 'Kamera Sistemleri | Iotek Teknoloji',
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
    title: 'Haberleşme Sistemleri | Iotek Teknoloji',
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
    title: 'Ses Sistemleri | Iotek Teknoloji',
    data: {
      slug: 'ses-sistemleri',
      titleEn: 'Sound Systems | Iotek Technology',
      description: 'Fabrika, tesis ve kampüsler için profesyonel ses dağıtım, anons ve acil durum seslendirme sistemleri.',
      descriptionEn: 'Professional audio distribution, public address and emergency voice systems for factories, facilities and campuses.'
    }
  },
  {
    path: 'cozumlerimiz/maden-ekipmanlari',
    loadComponent: loadSolutionDetail,
    title: 'Maden Ekipmanları | Iotek Teknoloji',
    data: {
      slug: 'maden-ekipmanlari',
      titleEn: 'Mining Equipment | Iotek Technology',
      description: 'Yer altı ve açık ocak madencilik için güvenli, dayanıklı iletişim, aydınlatma ve izleme ekipmanları.',
      descriptionEn: 'Safe, rugged communication, lighting and monitoring equipment for underground and open-pit mining.'
    }
  },
  {
    path: 'cozumlerimiz/guc-elektronigi',
    loadComponent: loadSolutionDetail,
    title: 'Güç Elektroniği | Iotek Teknoloji',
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
    title: 'Kontrol Merkezi Çözümleri | Iotek Teknoloji',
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
    title: 'Elektrikli Arazi Aracı | Iotek Teknoloji',
    data: {
      slug: 'elektrikli-arazi-araci',
      titleEn: 'Electric Off-Road Vehicle | Iotek Technology',
      description: 'Zorlu saha koşulları için sıfır emisyonlu, 4x4 çekişli, modüler elektrikli arazi aracı çözümleri.',
      descriptionEn: 'Zero-emission, 4x4, modular electric off-road vehicle solutions for demanding field conditions.'
    }
  },

  // Süreçlerimiz Rotası (Süreçler)
  {
    path: 'sureclerimiz',
    loadComponent: () => import('./pages/sureclerimiz/sureclerimiz.component').then(m => m.SureclerimizComponent),
    title: 'Süreçlerimiz | Iotek Teknoloji',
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
    title: 'Gizlilik Politikası | Iotek Teknoloji',
    data: {
      titleEn: 'Privacy Policy | Iotek Technology',
      description: 'Iotek Teknoloji gizlilik politikası: KVKK kapsamında kişisel verilerinizin nasıl işlendiği ve haklarınız.',
      descriptionEn: 'Iotek Technology privacy policy: how your personal data is processed under KVKK and your rights.',
      doc: 'privacy'
    }
  },
  {
    path: 'kullanim-kosullari',
    loadComponent: () => import('./pages/legal/legal.component').then(m => m.LegalComponent),
    title: 'Kullanım Koşulları | Iotek Teknoloji',
    data: {
      titleEn: 'Terms of Use | Iotek Technology',
      description: 'Iotek Teknoloji web sitesi kullanım koşulları.',
      descriptionEn: 'Terms of use for the Iotek Technology website.',
      doc: 'terms'
    }
  },

  { path: 'hakkimizda', redirectTo: 'kurumsal/hakkimizda' },
  { path: 'hizmetler/kamera-sistemleri', redirectTo: 'cozumlerimiz/kamera-sistemleri' },
  { path: 'hizmetler/haberlesme-sistemleri', redirectTo: 'cozumlerimiz/haberlesme-sistemleri' },
  { path: 'hizmetler/ses-sistemleri', redirectTo: 'cozumlerimiz/ses-sistemleri' },
  { path: 'hizmetler/maden-ekipmanlari', redirectTo: 'cozumlerimiz/maden-ekipmanlari' },
  { path: 'hizmetler/guc-elektronigi', redirectTo: 'cozumlerimiz/guc-elektronigi' },
  { path: 'hizmetler/kontrol-merkezi', redirectTo: 'cozumlerimiz/kontrol-merkezi' },
  { path: 'hizmetler/elektrikli-arazi-araci', redirectTo: 'cozumlerimiz/elektrikli-arazi-araci' },

  // Current WordPress site (iotek.com.tr) URLs, so existing links keep working after launch
  { path: 'cozumlerimiz', redirectTo: 'cozumlerimiz/kamera-sistemleri', pathMatch: 'full' },
  { path: 'hizmetlerimiz', redirectTo: 'sureclerimiz' },
  { path: 'bize-ulasin', redirectTo: 'iletisim' },
  { path: 'talep-cozumler', redirectTo: 'iletisim' },
  { path: 'talep-servis', redirectTo: 'iletisim' },
  { path: 'talep-insan-kaynaklari', redirectTo: 'iletisim' },
  { path: 'iocar', redirectTo: 'kurumsal/markalarimiz' },

  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then(m => m.NotFoundComponent),
    title: '404 - Sayfa Bulunamadı | Iotek Teknoloji',
    data: {
      titleEn: '404 - Page Not Found | Iotek Technology',
      description: 'Aradığınız sayfa bulunamadı.',
      descriptionEn: 'The page you are looking for could not be found.'
    }
  }
];
