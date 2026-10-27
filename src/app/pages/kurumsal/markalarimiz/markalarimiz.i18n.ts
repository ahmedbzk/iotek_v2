const tr = {
  banner: {
    title: 'Markalarımız',
    subtitle: 'Uzmanlık Alanlarımızı Çeşitlendirerek Büyüyoruz'
  },
  intro: {
    badge: 'Grup Şirketlerimiz',
    title: 'Her Biri Kendi Alanında Lider',
    text: 'Iotek Teknoloji çatısı altında faaliyet gösteren markalarımız, farklı sektörlerin spesifik ihtiyaçlarına odaklanarak derinlemesine uzmanlık ve yüksek mühendislik çözümleri sunar. Sinerjimiz gücümüzdür.'
  },
  brands: [
    {
      name: 'Beeses Audio Technologies',
      desc: 'Profesyonel ses sistemleri ve akustik çözümler sunuyoruz. Endüstriyel alanlar, ticari tesisler ve kamusal mekanlar için yüksek kaliteli ve dayanıklı ses donanımları geliştiriyoruz.',
      features: ['Genel Seslendirme ve Anons', 'Akustik Tasarım Çözümleri', 'Profesyonel Ses Ekipmanları'],
      image: 'assets/BeesesLogo.png',
      logo: 'assets/BeesesLogo.png',
      reverse: false
    },
    {
      name: 'Piltek Elektronik',
      desc: 'Güç elektroniği ve enerji yönetim sistemleri konusunda uzmanız. Kesintisiz güç ihtiyaçlarınızı karşılamak üzere tasarlanan UPS, redresör ve özel batarya çözümlerimizle enerjinizi güvence altına alıyoruz.',
      features: ['Kesintisiz Güç Kaynakları', 'Redresör ve İnvertör Sistemleri', 'Endüstriyel Akü Çözümleri'],
      image: 'assets/PiltekLogo.png',
      logo: 'assets/PiltekLogo.png',
      reverse: true
    },
    {
      name: 'IOCAR Electrical',
      desc: 'Elektrikli araç ve otomasyon çözümlerinde yenilikçi adımlar atıyoruz. Özellikle zorlu saha koşulları ve maden operasyonları için sıfır emisyonlu, yüksek performanslı elektrikli arazi araçları (EV) üretiyoruz.',
      features: ['Elektrikli Arazi Araçları', 'Sıfır Emisyonlu Taşıma', 'Özel Otomasyon Sistemleri'],
      image: 'assets/IocarLogo.png',
      logo: 'assets/IocarLogo.png',
      reverse: false
    }
  ],
  brandButton: 'Detaylı Bilgi Al',
  cta: {
    title: 'Ekosistemimizin Bir Parçası Olun',
    text: 'Tüm markalarımızın sunduğu entegre çözümlerle işinizi geleceğe taşımak için bizimle iletişime geçin.',
    button: 'İletişime Geç'
  }
};

const en: typeof tr = {
  banner: {
    title: 'Our Brands',
    subtitle: 'Growing by Broadening Our Areas of Expertise'
  },
  intro: {
    badge: 'Our Group Companies',
    title: 'Each a Leader in Its Field',
    text: 'Operating under the Iotek Technology umbrella, our brands focus on the specific needs of different industries, delivering in-depth expertise and high-end engineering solutions. Our synergy is our strength.'
  },
  brands: [
    {
      name: 'Beeses Audio Technologies',
      desc: 'We provide professional sound systems and acoustic solutions, developing high-quality, durable audio equipment for industrial sites, commercial facilities and public spaces.',
      features: ['Public Address & Announcement Systems', 'Acoustic Design Solutions', 'Professional Audio Equipment'],
      image: 'assets/BeesesLogo.png',
      logo: 'assets/BeesesLogo.png',
      reverse: false
    },
    {
      name: 'Piltek Elektronik',
      desc: 'We specialize in power electronics and energy management systems. With UPS units, rectifiers and custom battery solutions designed for uninterrupted power, we keep your energy supply secure.',
      features: ['Uninterruptible Power Supplies', 'Rectifier & Inverter Systems', 'Industrial Battery Solutions'],
      image: 'assets/PiltekLogo.png',
      logo: 'assets/PiltekLogo.png',
      reverse: true
    },
    {
      name: 'IOCAR Electrical',
      desc: 'We are taking innovative steps in electric vehicles and automation. We manufacture zero-emission, high-performance electric off-road vehicles (EVs), built especially for harsh field conditions and mining operations.',
      features: ['Electric Off-Road Vehicles', 'Zero-Emission Transport', 'Custom Automation Systems'],
      image: 'assets/IocarLogo.png',
      logo: 'assets/IocarLogo.png',
      reverse: false
    }
  ],
  brandButton: 'Learn More',
  cta: {
    title: 'Become Part of Our Ecosystem',
    text: 'Get in touch to take your business into the future with the integrated solutions offered across all our brands.',
    button: 'Get in Touch'
  }
};

export const MARKALARIMIZ_I18N = { tr, en };
