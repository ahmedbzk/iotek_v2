import { BEESES_URL } from '../urunlerimiz/urunlerimiz.data';

/** One image per solution, shared by the hero slides and the "Çözümlerimiz" cards so they stay in sync */
const SOLUTION_IMAGES = {
  camera: 'assets/images/hero-camera.webp',
  sound: 'assets/images/solutions/ses-sistemleri-overview.webp',
  comm: 'assets/images/hero-comm.webp',
  mining: 'assets/images/hero-mining.webp',
  power: 'assets/images/hero-power.webp',
  ev: 'assets/images/solutions/elektrikli-arazi-araci-overview.webp',
  control: 'assets/images/hero-control.webp'
};

export interface HeroSlide {
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  ctaRoute: string;
  /** External CTA target (opens in a new tab); overrides ctaRoute */
  ctaHref?: string;
  /** Slide is branded as a group company (logo + colors) */
  brand?: 'beeses';
  bgImage: string;
}

export interface Brand {
  name: string;
  logo: string;
  description: string;
  url: string;
  /** Section on the brands page */
  fragment?: string;
  /** Brand website, opened in a new tab instead of url */
  href?: string;
}

export interface Service {
  icon: string;
  title: string;
  desc: string;
  route: string;
  /** Delivered through a group company brand (shown in its colors) */
  brand?: 'beeses';
  image: string;
}

export interface Stat {
  value: string;
  label: string;
}

const tr = {
  hero: {
    pageTitle: 'İotek Teknoloji: Kamera, Ses, Haberleşme ve Maden Teknolojilerinde Uçtan Uca Mühendislik Çözümleri',
    contactCta: 'İletişime Geç',
    prev: 'Önceki',
    next: 'Sonraki',
    slideLabel: 'Slayt'
  },
  slides: [
    {
      tag: 'Çözümlerimiz',
      title: 'Kamera Sistemleri',
      subtitle: 'Kendi Akıllı İzleme Altyapınızı Oluşturun',
      description: 'Tüm kamera akışlarını tek panelden yönetin. IP kamera, NVR/DVR ve merkezi izleme çözümleriyle güvenliğinizi güçlendirin.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/kamera-sistemleri',
      bgImage: SOLUTION_IMAGES.camera
    },
    {
      tag: 'Grup Şirketimiz',
      title: 'Ses Sistemleri',
      subtitle: 'Beeses Audio ile Araç ve Profesyonel Ses Sistemleri',
      description: 'Araç ses sistemlerinden endüstriyel anons altyapılarına; Beeses Audio markasıyla tasarlayıp ürettiğimiz SQL, OF ve PETEK serisi amplifikatörlerle her frekansta güçlü ve net ses.',
      cta: 'Beeses Audio\'yu İnceleyin',
      ctaRoute: '/cozumlerimiz/ses-sistemleri',
      bgImage: SOLUTION_IMAGES.sound,
      ctaHref: BEESES_URL,
      brand: 'beeses'
    },
    {
      tag: 'Çözümlerimiz',
      title: 'Haberleşme Sistemleri',
      subtitle: 'Kurumsal Haberleşme Ağınızı Merkezileştirin',
      description: 'Ses ve veri iletişimini tek platformda toplayın. Saha ve merkez arasındaki bağlantıyı güçlendirin.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/haberlesme-sistemleri',
      bgImage: SOLUTION_IMAGES.comm
    },
    {
      tag: 'Çözümlerimiz',
      title: 'Maden Ekipmanları',
      subtitle: 'Zorlu Sahalar İçin Akıllı Maden Teknolojileri',
      description: 'Sert koşullara dayanıklı iletişim ekipmanları ve izleme sistemleriyle maden operasyonlarınızı güvence altına alın.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/maden-ekipmanlari',
      bgImage: SOLUTION_IMAGES.mining
    },
    {
      tag: 'Çözümlerimiz',
      title: 'Güç Elektroniği',
      subtitle: 'Enerji Verimliliğinizi Maksimize Edin',
      description: 'Güç kaynaklarından enerji depolama sistemlerine kadar endüstriyel güç elektroniği çözümleri.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/guc-elektronigi',
      bgImage: SOLUTION_IMAGES.power
    },
    {
      tag: 'Çözümlerimiz',
      title: 'Elektrikli Arazi Aracı',
      subtitle: 'Sıfır Emisyonlu Saha Operasyonları',
      description: 'Maden ve endüstriyel sahalar için özel tasarlanmış elektrikli arazi araçları ile operasyon maliyetlerinizi düşürün.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/elektrikli-arazi-araci',
      bgImage: SOLUTION_IMAGES.ev
    },
    {
      tag: 'Çözümlerimiz',
      title: 'Kontrol Merkezi Çözümleri',
      subtitle: 'Tüm Sistemlerinizi Tek Merkezden Yönetin',
      description: 'Güvenlik, haberleşme ve otomasyon sistemlerinizi entegre eden akıllı kontrol merkezi çözümleri.',
      cta: 'Daha Fazla Bilgi',
      ctaRoute: '/cozumlerimiz/kontrol-merkezi',
      bgImage: SOLUTION_IMAGES.control
    }
  ] as HeroSlide[],
  about: {
    badge: 'Hakkımızda',
    titleLine1: 'Güvenli Altyapılar,',
    titleLine2: 'Akıllı Çözümler ve Endüstriyel Ürünler',
    p1: 'İotek Teknoloji olarak 10 yılı aşkın deneyimimizle Türkiye\'nin önde gelen teknoloji çözüm ortağıyız. Haberleşme sistemlerinden güvenlik altyapılarına, maden ekipmanlarından elektrikli araçlara kadar geniş bir yelpazede hizmet sunuyor; ses sistemlerinden maden aydınlatmasına uzanan endüstriyel ürünlerimizi kendi Ar-Ge ve üretim gücümüzle geliştiriyoruz.',
    p2: 'Her projeyi müşterilerimizin ihtiyaçlarını merkeze alarak tasarlıyor; mühendislik gücümüzü ve teknoloji birikimimizi en üst düzeyde kullanıyoruz.',
    cta: 'Hakkımızda Daha Fazla',
    cards: {
      global: { title: 'Küresel Standartlar', desc: 'Uluslararası standartlara uygun çözümler' },
      reliable: { title: 'Güvenilir Altyapı', desc: '%99.9 uptime garantili çözümler' },
      team: { title: 'Uzman Ekip', desc: 'Sertifikalı mühendisler ve teknisyenler' }
    }
  },
  servicesSection: {
    title: 'Çözümlerimiz',
    desc: 'Geleceğin teknolojileriyle donatılmış, güvenilir ve yenilikçi çözümlerimizi keşfedin.',
    prev: 'Önceki',
    next: 'Sonraki'
  },
  services: [
    { icon: 'camera', title: 'Kamera Sistemleri', desc: 'IP kamera, güvenlik ve izleme', route: '/cozumlerimiz/kamera-sistemleri', image: SOLUTION_IMAGES.camera },
    { icon: 'sound', title: 'Ses Sistemleri', desc: 'Beeses Audio araç ve profesyonel ses sistemleri', route: '/cozumlerimiz/ses-sistemleri', image: SOLUTION_IMAGES.sound, brand: 'beeses' },
    { icon: 'comm', title: 'Haberleşme Sistemleri', desc: 'Telsiz ve iletişim sistemleri', route: '/cozumlerimiz/haberlesme-sistemleri', image: SOLUTION_IMAGES.comm },
    { icon: 'mining', title: 'Maden Ekipmanları', desc: 'Saha ve maden iletişim ekipmanları', route: '/cozumlerimiz/maden-ekipmanlari', image: SOLUTION_IMAGES.mining },
    { icon: 'power', title: 'Güç Elektroniği', desc: 'Enerji yönetim ve güç sistemleri', route: '/cozumlerimiz/guc-elektronigi', image: SOLUTION_IMAGES.power },
    { icon: 'ev', title: 'Elektrikli Arazi Aracı', desc: 'Sıfır emisyonlu saha araçları', route: '/cozumlerimiz/elektrikli-arazi-araci', image: SOLUTION_IMAGES.ev },
    { icon: 'control', title: 'Kontrol Merkezi Çözümleri', desc: 'Akıllı kontrol merkezi çözümleri', route: '/cozumlerimiz/kontrol-merkezi', image: SOLUTION_IMAGES.control }
  ] as Service[],
  brandsSection: {
    title: 'Markalarımız',
    desc: 'İotek Teknoloji çatısı altında faaliyet gösteren grup şirketlerimiz, farklı uzmanlık alanlarında entegre hizmetler sunar. Her biri kendi alanında yüksek teknoloji, mühendislik gücü ve çözüm odaklı yaklaşımıyla öne çıkar.',
    link: 'İncele →'
  },
  brands: [
    {
      name: 'Beeses Audio Technologies',
      logo: 'assets/BeesesLogo.webp',
      description: 'Profesyonel ses sistemleri ve akustik çözümler',
      url: '/kurumsal/markalarimiz',
      href: BEESES_URL
    },
    {
      name: 'Piltek Elektronik',
      logo: 'assets/PiltekLogo.webp',
      description: 'Güç elektroniği ve enerji yönetim sistemleri',
      url: '/kurumsal/markalarimiz',
      fragment: 'piltek'
    },
    {
      name: 'IOCAR Electrical',
      logo: 'assets/IocarLogo.webp',
      description: 'Elektrikli araç ve otomasyon çözümleri',
      url: '/kurumsal/markalarimiz',
      fragment: 'iocar'
    }
  ] as Brand[],
  stats: [
    { value: '50+', label: 'Tamamlanan Proje' },
    { value: '10+', label: 'Yıllık Deneyim' },
    { value: '50+', label: 'Kurumsal Müşteri' }
  ] as Stat[],
  contact: {
    badge: 'Bize Ulaşın',
    titleLine1: 'Projeniz İçin',
    titleLine2: 'Teklif Alın',
    desc: 'Uzman mühendislik ekibimiz; saha keşfi, ihtiyaç analizi ve anahtar teslim uygulama süreçlerinde bir telefon uzağınızda.',
    phoneLabel: 'Telefon',
    emailLabel: 'E-posta',
    addressLabel: 'Adres',
    address: 'Giyimkent, Esenler / İstanbul'
  }
};

const en: typeof tr = {
  hero: {
    pageTitle: 'Iotek Technology: End-to-End Engineering Solutions in Camera, Sound, Communication and Mining Technologies',
    contactCta: 'Get in Touch',
    prev: 'Previous',
    next: 'Next',
    slideLabel: 'Slide'
  },
  slides: [
    {
      tag: 'Our Solutions',
      title: 'Camera Systems',
      subtitle: 'Build Your Own Smart Surveillance Infrastructure',
      description: 'Manage every camera feed from a single dashboard. Strengthen your security with IP cameras, NVR/DVR and centralized monitoring solutions.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/kamera-sistemleri',
      bgImage: SOLUTION_IMAGES.camera
    },
    {
      tag: 'Our Group Company',
      title: 'Sound Systems',
      subtitle: 'Car and Professional Audio with Beeses Audio',
      description: 'From car audio to industrial public address systems: powerful, clear sound at every frequency with the SQL, OF and PETEK series amplifiers we design and build under the Beeses Audio brand.',
      cta: 'Explore Beeses Audio',
      ctaRoute: '/cozumlerimiz/ses-sistemleri',
      bgImage: SOLUTION_IMAGES.sound,
      ctaHref: BEESES_URL,
      brand: 'beeses'
    },
    {
      tag: 'Our Solutions',
      title: 'Communication Systems',
      subtitle: 'Centralize Your Corporate Communication Network',
      description: 'Bring voice and data communication together on a single platform and strengthen the link between the field and headquarters.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/haberlesme-sistemleri',
      bgImage: SOLUTION_IMAGES.comm
    },
    {
      tag: 'Our Solutions',
      title: 'Mining Equipment',
      subtitle: 'Smart Mining Technologies for Demanding Sites',
      description: 'Safeguard your mining operations with rugged communication equipment and monitoring systems built for harsh conditions.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/maden-ekipmanlari',
      bgImage: SOLUTION_IMAGES.mining
    },
    {
      tag: 'Our Solutions',
      title: 'Power Electronics',
      subtitle: 'Maximize Your Energy Efficiency',
      description: 'Industrial power electronics solutions, from power supplies to energy storage systems.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/guc-elektronigi',
      bgImage: SOLUTION_IMAGES.power
    },
    {
      tag: 'Our Solutions',
      title: 'Electric Off-Road Vehicle',
      subtitle: 'Zero-Emission Field Operations',
      description: 'Cut operating costs with electric off-road vehicles purpose-built for mining and industrial sites.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/elektrikli-arazi-araci',
      bgImage: SOLUTION_IMAGES.ev
    },
    {
      tag: 'Our Solutions',
      title: 'Control Center Solutions',
      subtitle: 'Manage All Your Systems from a Single Center',
      description: 'Smart control center solutions that integrate your security, communication and automation systems.',
      cta: 'Learn More',
      ctaRoute: '/cozumlerimiz/kontrol-merkezi',
      bgImage: SOLUTION_IMAGES.control
    }
  ],
  about: {
    badge: 'About Us',
    titleLine1: 'Secure Infrastructure,',
    titleLine2: 'Smart Solutions and Industrial Products',
    p1: 'With over 10 years of experience, Iotek Technology is one of Türkiye\'s leading technology solution partners. We deliver a broad range of services, from communication systems to security infrastructure and from mining equipment to electric vehicles, and we develop industrial products, from sound systems to mining lighting, with our own R&D and manufacturing capabilities.',
    p2: 'We design every project around our customers\' needs, putting our engineering strength and technological expertise to full use.',
    cta: 'More About Us',
    cards: {
      global: { title: 'Global Standards', desc: 'Solutions compliant with international standards' },
      reliable: { title: 'Reliable Infrastructure', desc: 'Solutions with a 99.9% uptime guarantee' },
      team: { title: 'Expert Team', desc: 'Certified engineers and technicians' }
    }
  },
  servicesSection: {
    title: 'Our Solutions',
    desc: 'Discover our reliable, innovative solutions built on the technologies of tomorrow.',
    prev: 'Previous',
    next: 'Next'
  },
  services: [
    { icon: 'camera', title: 'Camera Systems', desc: 'IP cameras, security and surveillance', route: '/cozumlerimiz/kamera-sistemleri', image: SOLUTION_IMAGES.camera },
    { icon: 'sound', title: 'Sound Systems', desc: 'Beeses Audio car and professional sound systems', route: '/cozumlerimiz/ses-sistemleri', image: SOLUTION_IMAGES.sound, brand: 'beeses' },
    { icon: 'comm', title: 'Communication Systems', desc: 'Radio and communication systems', route: '/cozumlerimiz/haberlesme-sistemleri', image: SOLUTION_IMAGES.comm },
    { icon: 'mining', title: 'Mining Equipment', desc: 'Field and mining communication equipment', route: '/cozumlerimiz/maden-ekipmanlari', image: SOLUTION_IMAGES.mining },
    { icon: 'power', title: 'Power Electronics', desc: 'Energy management and power systems', route: '/cozumlerimiz/guc-elektronigi', image: SOLUTION_IMAGES.power },
    { icon: 'ev', title: 'Electric Off-Road Vehicle', desc: 'Zero-emission field vehicles', route: '/cozumlerimiz/elektrikli-arazi-araci', image: SOLUTION_IMAGES.ev },
    { icon: 'control', title: 'Control Center Solutions', desc: 'Smart control center solutions', route: '/cozumlerimiz/kontrol-merkezi', image: SOLUTION_IMAGES.control }
  ],
  brandsSection: {
    title: 'Our Brands',
    desc: 'Operating under the Iotek Technology umbrella, our group companies deliver integrated services across distinct areas of expertise. Each stands out in its field for advanced technology, engineering strength and a solution-focused approach.',
    link: 'Explore →'
  },
  brands: [
    {
      name: 'Beeses Audio Technologies',
      logo: 'assets/BeesesLogo.webp',
      description: 'Professional sound systems and acoustic solutions',
      url: '/kurumsal/markalarimiz',
      href: BEESES_URL
    },
    {
      name: 'Piltek Elektronik',
      logo: 'assets/PiltekLogo.webp',
      description: 'Power electronics and energy management systems',
      url: '/kurumsal/markalarimiz',
      fragment: 'piltek'
    },
    {
      name: 'IOCAR Electrical',
      logo: 'assets/IocarLogo.webp',
      description: 'Electric vehicle and automation solutions',
      url: '/kurumsal/markalarimiz',
      fragment: 'iocar'
    }
  ],
  stats: [
    { value: '50+', label: 'Completed Projects' },
    { value: '10+', label: 'Years of Experience' },
    { value: '50+', label: 'Corporate Clients' }
  ],
  contact: {
    badge: 'Contact Us',
    titleLine1: 'Get a Quote',
    titleLine2: 'for Your Project',
    desc: 'Our expert engineering team is just a phone call away for site surveys, needs analysis and turnkey implementation.',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    addressLabel: 'Address',
    address: 'Giyimkent, Esenler / Istanbul'
  }
};

export const HOME_I18N = { tr, en };
