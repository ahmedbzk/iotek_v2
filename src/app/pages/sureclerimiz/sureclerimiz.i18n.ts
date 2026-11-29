const tr = {
  banner: {
    title: 'Hizmetlerimiz',
    subtitle: 'Geleceği Şekillendiren Mühendislik Adımları'
  },
  steps: [
    {
      id: 'ihtiyac-analizi',
      title: 'İhtiyaç Analizi',
      subtitle: 'Derinlemesine analiz, net yol haritası.',
      desc: 'Mevcut durumunuzu, hedeflerinizi ve saha gerçeklerinizi birlikte değerlendiriyoruz. Paydaş görüşmeleri, keşif çalışmaları ve veri odaklı ölçümlerle kullanım senaryolarını netleştiriyor; riskleri, mevzuat/standart uyumunu ve kapasite planlamasını ortaya koyuyoruz. Sonuçta, önceliklendirilmiş gereksinim listesi, çözüm yaklaşımı ve yol haritasını somutlaştırıyoruz.',
      icon: 'search',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/ihtiyac-analizi.webp'
    },
    {
      id: 'projelendirme',
      title: 'Projelendirme',
      subtitle: 'İhtiyaca uygun tasarım, net proje. Sağlam mimari, sürdürülebilir çözüm.',
      desc: 'Analiz çıktılarına dayalı, ölçeklenebilir ve sürdürülebilir bir sistem tasarımı oluşturuyoruz. Mimari kurguyu, yerleşim ve altyapı planlarını, güvenlik ve erişim politikalarını, yedeklilik ve izlenebilirlik katmanlarını dokümante ediyor; test ve kabul kriterleri ile proje takvimini netleştiriyoruz. Hedef, sahaya inince kesintisiz uygulanabilir bir proje seti sunmaktır.',
      icon: 'edit',
      color: '#184341',
      image: 'assets/images/hizmetler/projelendirme.webp'
    },
    {
      id: 'uygulama-kurulum',
      title: 'Uygulama / Kurulum / Üretim',
      subtitle: 'Doğru kurulum, güvenilir performans.',
      desc: 'Onaylı projeyi sahada hayata geçiriyoruz. Malzeme ve ekipman tedariki, montaj ve kablolama, konfigürasyon ve etiketleme, iş güvenliği prosedürleri ve kalite kontrol adımlarını bütünleşik bir akışla yönetiyoruz. Kurulum sürecinde disiplinler arası koordinasyonu sağlayarak, planlanan performansı ve teslim takvimini güvence altına alıyoruz.',
      icon: 'settings',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/uygulama-kurulum.webp'
    },
    {
      id: 'devreye-alma',
      title: 'Devreye Alma',
      subtitle: 'İlk günden kararlı işletim. Güvenle devreye al, kesintisiz çalış.',
      desc: 'Sistemleri test planına göre doğruluyor, kalibrasyon ve performans ayarlarını tamamlıyoruz. Kabul kriterlerini birlikte gözden geçirerek, izleme ve alarm yapılarını devreye alıyoruz. Kullanıcı eğitimleri, operasyon el kitapları ve as-built dokümantasyonla, ilk günden kararlı ve güvenli işletim seviyesine geçiş sağlıyoruz.',
      icon: 'power',
      color: '#184341',
      image: 'assets/images/hizmetler/devreye-alma.webp'
    },
    {
      id: 'bakim-onarim',
      title: 'Bakım – Onarım',
      subtitle: 'Güvenilir destek, uzun ömürlü sistemler.',
      desc: 'Periyodik bakım, arıza yönetimi ve güncellemelerle sistemlerin sürdürülebilirliğini sağlıyoruz. Uzaktan ve yerinde destek, yedek parça ve envanter yönetimi, performans izleme ve raporlama ile yaşam döngüsü boyunca güvenilir çalışma sunuyoruz. Hedefimiz, duruş sürelerini azaltmak ve toplam sahip olma maliyetini optimize etmektir.',
      icon: 'tool',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/bakim-onarim.webp'
    }
  ],
  cta: {
    title: 'Projeleriniz İçin Hazırız',
    text: 'Size özel çözümler üretmek ve sorularınızı yanıtlamak için uzman mühendis ekibimizle buradayız. Bizimle hemen iletişime geçin.',
    button: 'Bize Ulaşın'
  }
};

const en: typeof tr = {
  banner: {
    title: 'Services',
    subtitle: 'Engineering Steps That Shape the Future'
  },
  steps: [
    {
      id: 'ihtiyac-analizi',
      title: 'Needs Analysis',
      subtitle: 'In-depth analysis, a clear roadmap.',
      desc: 'We assess your current situation, goals and site conditions together with you. Through stakeholder interviews, site surveys and data-driven measurements, we define use cases and identify risks, regulatory and standards compliance, and capacity requirements. The result is a prioritized list of requirements, a solution approach and a concrete roadmap.',
      icon: 'search',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/ihtiyac-analizi.webp'
    },
    {
      id: 'projelendirme',
      title: 'Project Design',
      subtitle: 'Design tailored to your needs, a clear project. Solid architecture, sustainable solutions.',
      desc: 'Building on the analysis results, we create a scalable and sustainable system design. We document the system architecture, layout and infrastructure plans, security and access policies, and redundancy and monitoring layers, and we define test and acceptance criteria along with the project schedule. The goal is a complete project package that can be executed on site without interruption.',
      icon: 'edit',
      color: '#184341',
      image: 'assets/images/hizmetler/projelendirme.webp'
    },
    {
      id: 'uygulama-kurulum',
      title: 'Implementation / Installation / Manufacturing',
      subtitle: 'Correct installation, reliable performance.',
      desc: 'We bring the approved design to life on site. Material and equipment procurement, assembly and cabling, configuration and labeling, occupational safety procedures and quality control are all managed in a single integrated workflow. By coordinating across disciplines throughout installation, we safeguard the planned performance and delivery schedule.',
      icon: 'settings',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/uygulama-kurulum.webp'
    },
    {
      id: 'devreye-alma',
      title: 'Commissioning',
      subtitle: 'Stable operation from day one. Commission with confidence, run without interruption.',
      desc: 'We verify systems against the test plan and complete calibration and performance tuning. Reviewing the acceptance criteria together with you, we bring monitoring and alarm structures online. With user training, operating manuals and as-built documentation, we ensure a smooth transition to stable, secure operation from day one.',
      icon: 'power',
      color: '#184341',
      image: 'assets/images/hizmetler/devreye-alma.webp'
    },
    {
      id: 'bakim-onarim',
      title: 'Maintenance & Repair',
      subtitle: 'Dependable support, long-lasting systems.',
      desc: 'Through periodic maintenance, fault management and updates, we keep your systems running sustainably. With remote and on-site support, spare parts and inventory management, and performance monitoring and reporting, we deliver reliable operation throughout the entire lifecycle. Our aim is to reduce downtime and optimize total cost of ownership.',
      icon: 'tool',
      color: '#00ABCD',
      image: 'assets/images/hizmetler/bakim-onarim.webp'
    }
  ],
  cta: {
    title: 'Ready for Your Projects',
    text: 'Our team of expert engineers is here to develop tailored solutions and answer your questions. Get in touch with us today.',
    button: 'Contact Us'
  }
};

export const SURECLERIMIZ_I18N = { tr, en };
