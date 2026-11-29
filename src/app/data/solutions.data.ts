import { Lang } from '../i18n/i18n.service';
import { BEESES_URL, ProductGroupId } from '../pages/urunlerimiz/urunlerimiz.data';

export interface SolutionCapability {
  title: string;
  description: string;
  icon: string;
}

export interface SolutionStat {
  value: string;
  label: string;
}

export interface SolutionDetail {
  slug: string;
  title: string;
  badge: string;
  heroSubtitle: string;
  bannerImage: string;
  overviewImage: string;
  overviewBadge: string;
  overviewHeading: string;
  description1: string;
  description2: string;
  stats: SolutionStat[];
  capabilities: SolutionCapability[];
  technicalHighlights: string[];
  featuresList: string[];
  /** Group company site this solution is delivered through (shown as a branded band + button) */
  externalUrl?: string;
  /** Product group listed on this page (from the Ürünlerimiz catalog) */
  productGroup?: ProductGroupId;
}

const tr = {
  'kamera-sistemleri': {
    slug: 'kamera-sistemleri',
    title: 'Kamera Sistemleri',
    badge: 'Akıllı Güvenlik ve Görüntüleme',
    heroSubtitle: 'Kristal berraklığında detay, her saniyede tam hakimiyet; güvenliği izlemekle kalmayın, her ayrıntıya hükmedin.',
    bannerImage: 'assets/images/solutions/kamera-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/kamera-sistemleri-overview.webp',
    overviewBadge: 'AI & IVS Destekli Altyapı',
    overviewHeading: 'IP Tabanlı, Ölçeklenebilir Kamera ve Akıllı Video Analitik Sistemleri',
    description1: 'IP tabanlı, ölçeklenebilir kamera altyapılarıyla tesislerinizi uçtan uca güvence altına alıyoruz. Gelişmiş görüntü işleme ve olay algılama (AI) yetenekleriyle anomali tespiti, istilacı algılama, kişi/araç sınıflandırma ve alan ihlali senaryolarını gerçek zamanlı yönetiyoruz.',
    description2: 'Keşif, projelendirme, kurulum, devreye alma ve bütünleşik izleme süreçlerinde tek elden, uluslararası standartlara uygun anahtar teslim çözümler sunuyoruz. Zorlu çevre koşullarına dayanıklı endüstriyel kameralar ile kritik tesislerin güvenliğini 7/24 kesintisiz kılıyoruz.',
    stats: [
      { value: '4K/8K', label: 'Ultra HD Çözünürlük' },
      { value: '%99.9', label: 'Kayıt ve Uptime Süresi' },
      { value: 'AI/IVS', label: 'Yapay Zeka Analitiği' },
      { value: '7/24', label: 'Merkezi Canlı İzleme' }
    ],
    capabilities: [
      {
        title: 'IP Kamera Çözümleri',
        description: 'Sabit, Dome, PTZ, Termal ve patlamaya dayanıklı Exproof endüstriyel kamera modelleriyle her koşulda net görüntü.',
        icon: 'camera'
      },
      {
        title: 'NVR ve Kayıt Altyapısı',
        description: 'Yüksek kapasiteli, RAID yedekli, kesintisiz veri saklama sağlayan profesyonel NVR sunucuları ve depolama üniteleri.',
        icon: 'server'
      },
      {
        title: 'Video Analitik (AI / IVS)',
        description: 'Yüz tanıma, plaka okuma, sınır ihlali, kayıp nesne ve kalabalık yoğunluk analiziyle proaktif tehdit tespiti.',
        icon: 'cpu'
      },
      {
        title: 'Ağ ve Depolama (NAS/SAN)',
        description: 'Bant genişliği planlaması, izole güvenlik VLAN ağları ve yüksek hızlı NAS/SAN merkezi veri depolama entegrasyonu.',
        icon: 'database'
      },
      {
        title: 'Bulut & Uzak İzleme',
        description: 'Güvenli şifreli mobil uygulama ve web konsolu ile dünyanın her yerinden tüm kameraları tek panelden yönetin.',
        icon: 'cloud'
      },
      {
        title: 'Siber Güvenlik & Yetkilendirme',
        description: 'Uçtan uca şifreleme, iki aşamalı doğrulama, kullanıcı rol matrisleri ve siber saldırılara karşı sertifikalı koruma.',
        icon: 'shield'
      }
    ],
    technicalHighlights: [
      'H.265+ akıllı video sıkıştırma algoritması ile %70 bant genişliği ve depolama tasarrufu',
      'IP67 ve IK10 vandalizme karşı dayanıklı dış ortam zırhlı muhafaza',
      'SCADA, yangın algılama ve kartlı geçiş sistemleriyle çift yönlü otomasyon entegrasyonu',
      'Düşük ışık ve zifiri karanlık için Starlight ve Termal algılama sensörleri'
    ],
    featuresList: [
      'IP Kamera Çözümleri (sabit, dome, PTZ, termal)',
      'NVR ve Kayıt Altyapısı',
      'Video Analitik (AI/IVS) ve Olay Yönetimi',
      'Ağ ve Depolama (NAS/SAN, bant genişliği planlama)',
      'Bulut İzleme, Mobil Erişim ve Uzak Yönetim',
      'Siber Güvenlik ve Erişim Yetkilendirme'
    ]
  },

  'haberlesme-sistemleri': {
    slug: 'haberlesme-sistemleri',
    title: 'Haberleşme Sistemleri',
    badge: 'Kesintisiz Kurumsal Ağ Altyapısı',
    heroSubtitle: 'Sınırları aşan kesintisiz bağlantı; dünyanın neresinde olursanız olun, en zor koşullarda bile kopmayan iletişim ağı.',
    bannerImage: 'assets/images/solutions/haberlesme-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/haberlesme-sistemleri-overview.webp',
    overviewBadge: 'Uçtan Uca Endüstriyel İletişim',
    overviewHeading: 'Geniş Alan Haberleşmesi, Fiber Omurga ve Endüstriyel IoT Ağları',
    description1: 'Zorlu sahalarda kesintisiz görüntü, ses ve veri için uçtan uca haberleşme altyapıları tasarlıyor, kuruyor ve yönetiyoruz. Fiber omurgadan PtP/PtMP kablosuz linklere, telsiz/trunk çözümlerinden LTE/5G ve IoT/LoRaWAN ağlarına kadar farklı teknolojileri aynı mimaride bütünleştiriyoruz.',
    description2: 'Düşük gecikme, yüksek erişilebilirlik ve güvenli şifreleme politikalarıyla operasyonel sürekliliği güvence altına alıyoruz. Sahada keşif ve RF planlamasından anahtar teslim kuruluma, 7/24 aktif izlemeden önleyici bakıma kadar tüm süreçleri profesyonel mühendislik ekibimizle tek elden yürütüyoruz.',
    stats: [
      { value: '100 Gbps', label: 'Fiber Taşıma Hızı' },
      { value: '< 2 ms', label: 'Ultra Düşük Gecikme' },
      { value: '50+ km', label: 'PtP Kablosuz Menzil' },
      { value: '7/24', label: 'Aktif Ağ İzleme' }
    ],
    capabilities: [
      {
        title: 'Ağ Tasarım & Optimizasyon',
        description: 'QoS önceliklendirme, kurumsal VLAN segmentasyonu ve yüksek trafik altında kesintisiz veri akışı mimarisi.',
        icon: 'network'
      },
      {
        title: 'Fiber Optik Altyapılar',
        description: 'FTTx projeleri, yedekli halka (ring) topolojisi tasarımı, füzyon ekleme ve hassas OTDR sertifikasyon testleri.',
        icon: 'zap'
      },
      {
        title: 'PtP & PtMP Kablosuz Linkler',
        description: 'Görüş hattı (LOS) ve zorlu arazilerde (NLOS) kilometrelerce mesafeye yüksek bant genişlikli kablosuz veri aktarımı.',
        icon: 'wifi'
      },
      {
        title: 'Telsiz ve Trunk Sistemleri',
        description: 'DMR ve TETRA tabanlı kurumsal telsiz haberleşmesi; acil durum kanalları ve geniş kapsama alanlı tekrarlayıcılar.',
        icon: 'radio'
      },
      {
        title: 'LoRaWAN Sensör Şebekeleri',
        description: 'Düşük güç tüketimli, pille yıllarca çalışan ve kilometrelerce mesafeye telemetri ileten IoT sensör ağları.',
        icon: 'satellite'
      },
      {
        title: 'Endüstriyel IoT & Telemetri',
        description: 'PLC, SCADA ve uzaktaki saha ekipmanlarının merkezi sunucularla çift yönlü, şifreli ve güvenli haberleşmesi.',
        icon: 'cpu'
      }
    ],
    technicalHighlights: [
      'Gereksinimlere özel yedekli (Ring / Mesh) omurga mimarisi ile sıfır kesinti toleransı',
      'Askeri düzeyde AES-256 veri şifreleme ve siber güvenlik duvarı (Firewall) koruması',
      'Aşırı sıcak, elektromanyetik parazit ve tozlu sahalara uygun endüstriyel switch donanımları',
      'SNMP ve merkezi NMS yazılımları ile hat kopması ve anomali anında otomatik alarm bildirimi'
    ],
    featuresList: [
      'Network Tasarım ve Optimizasyon (QoS, VLAN, segmentasyon)',
      'Fiber Optik Altyapılar (FTTx, ring/topoloji tasarımı)',
      'Noktadan Noktaya (PtP) / Noktadan Çok Noktaya (PtMP) Kablosuz Linkler',
      'Telsiz ve Trunk Sistemleri',
      'LoRaWAN Çözümleri',
      'Nesnelerin İnterneti (IoT) Çözümleri'
    ]
  },

  'ses-sistemleri': {
    slug: 'ses-sistemleri',
    externalUrl: BEESES_URL,
    productGroup: 'ses-sistemleri',
    title: 'Ses Sistemleri',
    badge: 'Profesyonel Akustik ve Ses Dağıtımı',
    heroSubtitle: 'Mükemmel akustiğin mühendislikle buluştuğu nokta; sesi sadece duymakla kalmayacak, her frekansta derinliği hissedeceksiniz.',
    bannerImage: 'assets/images/solutions/ses-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/ses-sistemleri-overview.webp',
    overviewBadge: 'Türk Mühendisliği ve Ar-Ge',
    overviewHeading: 'Endüstriyel Ses Dağıtımı, Acil Anons ve Özel Tasarım Amfi Çözümleri',
    description1: 'Her noktayı doğal berraklıkla duymak isteyenler için, yüksek teknolojiyle üretilmiş Türk mühendisliği eseri ürünler sunuyoruz. Uzun Ar-Ge süreçleriyle rafine edilen tasarımımız, müziğinizi ve anonslarınızı her zamankinden daha canlı, net ve saf biçimde hissetmeniz için tüm frekanslarda gerçekçi ve güçlü ses üretir.',
    description2: 'Ürünlerimiz; kişiselleştirilebilir görünüm, özel ses ayarları ve satış sonrası teknik destekle bir bütün hâline gelir. Fabrikalar, kampüsler, tüneller ve geniş endüstriyel tesisler için EN 54 sertifikalı acil anons ve yangın entegrasyonlu çözümler sağlıyoruz.',
    stats: [
      { value: 'EN 54', label: 'Yangın & Tahliye Onayı' },
      { value: 'Hi-Fi', label: 'Kayıpsız Akustik Netlik' },
      { value: 'D-Sınıfı', label: 'Yüksek Enerji Verimliliği' },
      { value: 'Çok Bölgeli', label: 'IP Matris Yönetimi' }
    ],
    capabilities: [
      {
        title: 'Özel Amfi Üretimi',
        description: 'Yüksek verimli D-Sınıfı devre mimarisi ve özel alüminyum soğutmalı kasalarla üretilen profesyonel amplifikatörler.',
        icon: 'volume'
      },
      {
        title: 'Özel Akustik Mühendislik',
        description: 'Tesisinizin mimari yapısına göre ses yankı ve anlaşılırlık simülasyonları ile en uygun hoparlör konumlandırması.',
        icon: 'sliders'
      },
      {
        title: 'IP Acil Anons Sistemleri',
        description: 'Yangın ve afet anında otomatik acil durum tahliye mesajı yayını yapan, EN 54-16 standartlarında sertifikalı altyapı.',
        icon: 'bell'
      },
      {
        title: 'Çok Bölgeli (Multi-Zone) Dağıtım',
        description: 'Farklı bina veya atölyelere bağımsız ses akışı sağlayan merkezi dokunmatik veya yazılımsal kontrol matrisleri.',
        icon: 'grid'
      },
      {
        title: 'Taşınabilir Saha Ses Üniteleri',
        description: 'Zorlu arazi ve açık hava operasyonları için bataryalı, hava şartlarına dayanıklı yüksek güçlü mobil hoparlörler.',
        icon: 'briefcase'
      },
      {
        title: 'Teknik Destek ve Bakım',
        description: 'Sistemlerin sürekli kusursuz çalışması için periyodik akustik ölçümler, kablo testleri ve 7/24 servis desteği.',
        icon: 'wrench'
      }
    ],
    technicalHighlights: [
      'Gürültülü endüstriyel ortamlarda dahi konuşma anlaşılırlığı garantisi (STI > 0.60 standardı)',
      'Arka plan gürültü seviyesini dinamik dinleyerek otomatik ses ayarı yapan ortam mikrofonu desteği',
      'Yangın algılama panelleriyle kuru kontak ve IP haberleşme protokolleri üzerinden tam entegrasyon',
      'Ağ üzerinden uzaktan erişim, ses kayıt arşivleme ve zamanlanmış müzik/zil otomasyonu'
    ],
    featuresList: [
      'Amfi Üretimi',
      'Özel Tasarım Amfi Hizmetleri',
      'Teknik Destek ve Bakım',
      'Taşınabilir Ses Üniteleri'
    ]
  },

  'maden-ekipmanlari': {
    slug: 'maden-ekipmanlari',
    productGroup: 'maden-ekipmani',
    title: 'Maden Ekipmanları',
    badge: 'ATEX ve Exproof Sertifikalı Güvenlik',
    heroSubtitle: 'Karanlığın en yoğun olduğu tehlikeli sahalarda güven veren ışık; zorlu şartlar için sarsılmaz bir aydınlatma gücü.',
    bannerImage: 'assets/images/solutions/maden-ekipmanlari-banner.webp',
    overviewImage: 'assets/images/solutions/maden-ekipmanlari-overview.webp',
    overviewBadge: 'Ağır Hizmet ve Yeraltı Güvenliği',
    overviewHeading: 'Zorlu Yeraltı Şartlarına Özel Madenci Lambaları ve Tünel Aydınlatması',
    description1: 'Yeraltı madencilik ortamlarının zorlu koşullarına uygun, şarjlı madenci kafa lambaları ve maden aydınlatma armatürü çözümleri üretiyoruz. Yüksek koruma ve güvenlik standartlarına bağlı kalarak, patlayıcı ortam güvenliği için Exproof gerekliliklerini karşılıyoruz.',
    description2: 'Uzun ömürlü batarya, güçlü ışık performansı ve sağlam gövde tasarımıyla operasyonların kesintisiz, güvenli ve verimli ilerlemesini destekliyoruz. Toz, su, çamur ve darbeye dayanıklı ürünlerimiz yeraltı çalışanlarının en büyük güvencesidir.',
    stats: [
      { value: 'ATEX', label: 'Patlama Güvenliği Onayı' },
      { value: '16+ Saat', label: 'Kesintisiz Çalışma Süresi' },
      { value: 'IP68', label: 'Tam Toz ve Su Geçirmezlik' },
      { value: 'IK10', label: 'Ağır Darbe Dayanımı' }
    ],
    capabilities: [
      {
        title: 'Şarjlı Madenci Kafa Lambaları',
        description: 'ATEX ve IECEx onaylı, ergonomik, hafif ve kaskla tam uyumlu yüksek lümenli madenci baş lambaları.',
        icon: 'sun'
      },
      {
        title: 'Tünel ve Galeri LED Aydınlatma',
        description: 'Metan gazı ve kömür tozu bulunan patlayıcı alanlar (Zone 1 / Zone 21) için sertifikalı Exproof armatürler.',
        icon: 'lightbulb'
      },
      {
        title: 'Ağır Hizmet Zırhlı Gövde',
        description: 'Korozyona dayanıklı alüminyum alaşım ve polikarbonat lens ile sarsıntı ve ezilmelere karşı maksimum direnç.',
        icon: 'shield'
      },
      {
        title: 'Akıllı Şarj İstasyonları',
        description: 'Yüzlerce lambayı eşzamanlı güvenle şarj eden, batarya ömrünü izleyen merkezi şarj panoları.',
        icon: 'battery-charging'
      },
      {
        title: 'Konum Takip (RFID / LoRa) Modülü',
        description: 'Acil durumlarda yer altındaki madencinin anlık konumunu yer üstü kontrol merkezine ileten entegre çip desteği.',
        icon: 'map-pin'
      },
      {
        title: 'Acil Durum SOS Flaşörü',
        description: 'Tehlike anında otomatik veya manuel tetiklenen kırmızı ikaz ve güçlü stroboskopik yardım sinyali.',
        icon: 'alert-triangle'
      }
    ],
    technicalHighlights: [
      'Grup I M1 / M2 ve Grup II ATEX sertifikasyonu ile metanlı kömür ve metal madenlerinde onaylı kullanım',
      'Özel optik odaklama ile hem geniş açı çalışma aydınlatması hem 150+ metre uzun menzil projektör modu',
      'Li-ion bataryalarda entegre mikroişlemcili akım, aşırı voltaj ve kısa devre güvenlik koruma katmanları',
      '-20°C ile +60°C arası aşırı saha sıcaklıklarında performans kaybı olmaksızın stabil ışık akısı'
    ],
    featuresList: [
      'Şarjlı Kafa Lambaları (ATEX uyumlu tasarım, yüksek koruma ve güvenlik)',
      'Uzun batarya ömrü, ergonomik kullanım',
      'Yüksek lümen, homojen ışık dağılımı',
      'Tünel İçi LED Aydınlatma (Patlayıcı ortamlar için güvenlik odaklı çözümler)',
      'Dayanıklı, su-toz-nem ve darbe korumalı armatürler',
      'Enerji verimli, uzun ömürlü LED modüller'
    ]
  },

  'guc-elektronigi': {
    slug: 'guc-elektronigi',
    title: 'Güç Elektroniği',
    badge: 'Kesintisiz ve Akıllı Enerji Yönetimi',
    heroSubtitle: 'Geleceği besleyen kesintisiz ve ölçeklenebilir enerji; kritik operasyonlarınızda durmak bilmeyen, yüksek güvenilirliğe sahip performans.',
    bannerImage: 'assets/images/solutions/guc-elektronigi-banner.webp',
    overviewImage: 'assets/images/solutions/guc-elektronigi-overview.webp',
    overviewBadge: 'Piltek & Endüstriyel Güç Sistemleri',
    overviewHeading: 'Özel Pil Paketleri, DC-DC / AC-DC Dönüştürücüler ve Akıllı Enerji Çözümleri',
    description1: 'İhtiyaca özel pil paketleri, DC-DC, AC-DC dönüştürücüler ve şarj modülleri tasarlayıp üretiyoruz. Hedef kapasite ve çalışma süresine göre hücre konfigürasyonlarını optimize ediyor; güvenli BMS, termal yönetim ve dayanıklı mekanik tasarımla uzun ömürlü enerji çözümleri sunuyoruz.',
    description2: 'AC-DC ve DC-DC tarafında talep edilen giriş/çıkış değerlerine uygun, yüksek verimli ve kapsamlı koruma devreleriyle donatılmış modüller geliştiriyoruz; proje bazlı entegrasyon ve test süreçlerini uçtan uca yönetiyoruz.',
    stats: [
      { value: '%96+', label: 'Dönüşüm Verimliliği' },
      { value: '3000+', label: 'Şarj Döngü Ömrü' },
      { value: 'Akıllı BMS', label: 'Hücre Dengeleme & Koruma' },
      { value: 'CAN / RS485', label: 'Endüstriyel Veri Yolu' }
    ],
    capabilities: [
      {
        title: 'Özel Pil Paketi Tasarımı',
        description: 'LiFePO4 ve Li-ion hücrelerle müşteriye özel gerilim, kapasite ve mekanik form faktörüne uygun batarya blokları.',
        icon: 'battery'
      },
      {
        title: 'Akıllı Batarya Yönetimi (BMS)',
        description: 'Hücre voltaj dengeleme, aşırı akım, aşırı sıcaklık ve derin deşarj koruması sağlayan yerli yazılımlı BMS kartları.',
        icon: 'cpu'
      },
      {
        title: 'DC-DC Dönüştürücüler',
        description: 'Geniş giriş voltaj aralıklarında çalışan, galvanik izolasyonlu, düşük dalgalanma (low-ripple) özellikli güç modülleri.',
        icon: 'refresh-cw'
      },
      {
        title: 'AC-DC Endüstriyel Güç Üniteleri',
        description: 'PFC güç faktörü düzeltmeli, yüksek sıcaklıkta performans kaybetmeyen kesintisiz güç ve redresör çözümleri.',
        icon: 'zap'
      },
      {
        title: 'Termal ve Mekanik Mühendislik',
        description: 'Hücrelerin ömrünü uzatan optimize edilmiş ısı tahliye kanalları, titreşime dayanıklı sağlam alüminyum gövde.',
        icon: 'layers'
      },
      {
        title: 'Saha Test & Sertifikasyon',
        description: 'EMC, EMI, kısa devre ve termal stres testleri ile uluslararası standartlara tam uyumlu mühendislik raporlaması.',
        icon: 'check-circle'
      }
    ],
    technicalHighlights: [
      'Geniş çalışma sıcaklığı aralığı (-30°C ile +65°C) ve pasif soğutmalı sessiz kompakt dizayn',
      'CAN-Bus, Modbus RTU ve Bluetooth protokolleri ile anlık voltaj, sıcaklık ve SoC (Şarj Durumu) izleme',
      'Modüler hücre yapısı sayesinde kolay kapasite artırımı ve hızlı servis müdahalesi',
      'Ters polarite, aşırı gerilim ve aşırı akım durumlarında mikrosaniyeler içinde devre kesici koruma'
    ],
    featuresList: [
      'Özel Pil Paketleri: Hücre mimarisi (seri/paralel), kapasite ve süre optimizasyonu',
      'Gelişmiş BMS, dengeleme, akım/ısıl koruma mekanizmaları',
      'Mekanik kasa, termal tasarım ve konnektör uyarlama',
      'AC-DC ve DC-DC Dönüştürücüler: İhtiyaca özel giriş/çıkış voltaj ve akım spesifikasyonları',
      'Yüksek verim, düşük ripple/EMI değerleri ve galvanik yalıtım',
      'Kapsamlı koruma devreleri ve uzaktan izleme arayüzleri'
    ]
  },

  'kontrol-merkezi': {
    slug: 'kontrol-merkezi',
    title: 'Kontrol Merkezi Çözümleri',
    badge: '7/24 Kesintisiz Komuta ve İzleme',
    heroSubtitle: 'Karmaşayı disipline eden yönetim mimarisi; stratejik kararların alındığı kalpte, tüm sistemlerin kusursuz senkronizasyonu.',
    bannerImage: 'assets/images/solutions/kontrol-merkezi-banner.webp',
    overviewImage: 'assets/images/solutions/kontrol-merkezi-overview.webp',
    overviewBadge: 'Komuta Kontrol & Video Wall',
    overviewHeading: 'Operatör Konsolları, Video Wall Duvarları ve Entegre Otomasyon Mimarisi',
    description1: 'Kritik operasyonlar için kurum ve şirketlerin kontrol merkezlerini uçtan uca tasarlıyor, kuruyor ve devreye alıyoruz. Operatör ergonomisi, akustik ve aydınlatma dengesiyle desteklenen çalışma alanlarını; DLP/LED video duvarları, çok kaynaklı görüntü yönetimi, KVM ve otomasyon altyapılarıyla bütünleştiriyoruz.',
    description2: 'Sistem odası, kablolama, güç–soğutma ve siber güvenlik katmanlarını yedekli mimaride kurgulayarak 7/24 süreklilik, izlenebilirlik ve ölçeklenebilirlik sağlıyoruz.',
    stats: [
      { value: '7/24', label: 'Kesintisiz Çalışma Süresi' },
      { value: 'ISO 11064', label: 'Ergonomi ve Tasarım Standardı' },
      { value: 'Zero-Latency', label: 'KVM Görüntü Aktarımı' },
      { value: 'MicroLED', label: 'Yüksek Parlaklıklı Video Wall' }
    ],
    capabilities: [
      {
        title: 'Mimari ve Ergonomi Tasarımı',
        description: 'Operatör masaları, görüş hatları, akustik izolasyon, sirkadiyen aydınlatma ve 24/7 konfor odaklı oda yerleşimi.',
        icon: 'layout'
      },
      {
        title: 'Ekran Duvarları (Video Wall)',
        description: 'DLP küpleri, ultra dar çerçeveli LCD ve dikişsiz MicroLED ekranlarla çok pencereli devasa görüntüleme sistemleri.',
        icon: 'monitor'
      },
      {
        title: 'KVM ve Otomasyon Matrisleri',
        description: 'Tek klavye ve fare ile onlarca sunucuyu anında yönetmeyi sağlayan gecikmesiz KVM matrix anahtarlama.',
        icon: 'sliders'
      },
      {
        title: 'Sistem Odası Altyapıları',
        description: 'Rack kabinetler, yedekli UPS güç kaynakları, PDU, hassas in-row iklimlendirme ve gazlı yangın söndürme.',
        icon: 'server'
      },
      {
        title: 'Yapısal Ağ ve Fiber Omurga',
        description: 'Cat6A/Cat7 ve çok modlu/tek modlu fiber optik hatlar, izole omurga switchler ve siber güvenlik duvarları.',
        icon: 'git-branch'
      },
      {
        title: 'Entegrasyon ve Devreye Alma',
        description: 'SCADA, CCTV, harita CBS sistemleri ve alarm yazılımlarının tek ortak kontrol ekranında birleştirilmesi.',
        icon: 'settings'
      }
    ],
    technicalHighlights: [
      'ISO 11064 kontrol merkezi ergonomi standardına tam uyumlu mühendislik ve mimari çizimler',
      'Yedekli güç (Redundant N+1 UPS) ve ikincil jeneratör geçişleri ile sıfır güç kesintisi garantisi',
      'Senaryo tabanlı acil durum otomasyonu: Bir tehdit algılandığında ilgili kamera ve alarmlar ana duvarda otomatik açılır',
      'Operatör masa konsollarında motorlu yükseklik ayarı ve dahili kablo yönetim tünelleri'
    ],
    featuresList: [
      'Mimari ve Ergonomi Tasarımı (Operatör masaları, izleme hatları, akustik ve aydınlatma)',
      'Ekran Duvarları ve Görüntü Sistemleri (DLP/LED/LCD video wall, çok kaynaklı görüntü yönetimi)',
      'Kontrol ve Otomasyon Sistemleri (KVM matrisleri, dokunmatik kontrol panelleri, dashboardlar)',
      'Sistem Odası Altyapıları (Rack kabinet, UPS, PDU, in-row soğutma ve çevresel izleme)',
      'Kablolama ve Ağ Altyapısı (Yapısal kablolama, fiber–bakır hat planlama, VLAN/QoS)',
      'Süreklilik ve Güvenlik (7/24 operasyon, felaket kurtarma, CCTV entegrasyonu ve log yönetimi)'
    ]
  },

  'elektrikli-arazi-araci': {
    slug: 'elektrikli-arazi-araci',
    title: 'Elektrikli Arazi Aracı',
    badge: 'İocar & Yeşil Mobilite Teknolojileri',
    heroSubtitle: 'Sahanın ham gücünü geleceğin akıllı verisiyle birleştiriyoruz; operasyonel mükemmellik için teknolojiyi en uç noktaya taşıyoruz.',
    bannerImage: 'assets/images/solutions/elektrikli-arazi-araci-banner.webp',
    overviewImage: 'assets/images/solutions/elektrikli-arazi-araci-overview.webp',
    overviewBadge: 'Sıfır Emisyon & 4x4 Güç',
    overviewHeading: 'Zorlu Arazi Koşullarına Uyumlu, Modüler ve Dayanıklı Elektrikli Platform',
    description1: 'Elektrikli arazi aracı (İocar) projemiz; sürdürülebilir güç aktarımı, çok amaçlı yük taşıma kabiliyeti ve zorlu saha koşullarına uyumlu modüler yapı hedefleriyle geliştirilmektedir. Tasarım yaklaşımımız; 4x4 çekiş mimarisi, yüksek mukavemetli şasi ve işlevsel kasa çözümlerini bir araya getirmektedir.',
    description2: 'Bağ-bahçe işletmelerinden belediye park-bahçe ekiplerine, ormancılık ve kırsal saha operasyonlarına kadar geniş bir kullanım alanını gözetmektedir. Yerinde şarjı destekleyebilecek alternatif enerji altyapılarıyla uyum, sıfır emisyon, düşük gürültü profili ve bakım kolaylığı sunmaktadır. Bizimle iş ortaklığı kurmak ve bayilik fırsatlarından yararlanmak için iletişime geçebilirsiniz.',
    stats: [
      { value: '4x4', label: 'Akıllı Dört Çeker Çekiş' },
      { value: 'Sıfır', label: 'Karbon Emisyonu' },
      { value: '%40+', label: 'Eğim Tırmanma Açısı' },
      { value: '100+ km', label: 'Tek Şarj İle Menzil' }
    ],
    capabilities: [
      {
        title: 'Yüksek Torklu Elektrikli Motor',
        description: 'Düşük devirde maksimum tork sağlayan fırçasız elektrik motorları ile ağır yük altında bile sarsıntısız kalkış.',
        icon: 'zap'
      },
      {
        title: '4x4 Bağımsız Çekiş Sistemi',
        description: 'Zorlu çamur, kum, taşlık ve dik eğimli arazilerde kaymayı önleyen akıllı diferansiyel kilitli güç aktarımı.',
        icon: 'compass'
      },
      {
        title: 'Modüler Kasa Seçenekleri',
        description: 'Damperli yük kasası, personel taşıma kabini, ilaçlama veya itfaiye donanımı gibi ihtiyaca göre değişen üst yapı.',
        icon: 'box'
      },
      {
        title: 'Sıfır Emisyon ve Sessiz Sürüş',
        description: 'İç mekanlar, seralar, turistik tesisler ve doğa koruma alanlarında çevreye ve canlılara zarar vermeyen kullanım.',
        icon: 'feather'
      },
      {
        title: 'Güneş ve Alternatif Şarj Desteği',
        description: 'Şebekenin bulunmadığı uzak tarım ve maden sahalarında güneş enerjisi ve taşınabilir bataryalarla yerinde şarj imkânı.',
        icon: 'sun'
      },
      {
        title: 'Düşük Bakım ve Yerli Destek',
        description: 'İçten yanmalı motorlara kıyasla %80 daha az hareketli parça, düşük bakım maliyeti ve hızlı yedek parça erişimi.',
        icon: 'tool'
      }
    ],
    technicalHighlights: [
      'Güçlendirilmiş elektrostatik boyalı çelik boru şasi ile darbe ve korozyona karşı üstün mukavemet',
      'IP67 yalıtımlı lityum batarya paketi sayesinde sulu ve çamurlu arazilerden güvenli geçiş',
      'Rejeneratif frenleme ile yokuş inişlerde bataryayı otomatik şarj edebilme özelliği',
      'Hızlı ve güvenli standart 220V ev tipi prizden veya endüstriyel şarj istasyonundan dolum'
    ],
    featuresList: [
      '4x4 Çekiş Mimarisi ve Zorlu Saha Dayanımı',
      'Sürdürülebilir Güç Aktarımı ve Sıfır Karbon Ayak İzi',
      'Çok Amaçlı Yük Taşıma ve Modüler Kasa Yapısı',
      'Yerinde Şarj ve Alternatif Enerji Uyumluluğu',
      'Düşük Gürültü Profili ve Titreşimsiz Konforlu Sürüş',
      'Geniş Bayilik ve Kurumsal İş Ortaklığı Olanakları'
    ]
  }
} satisfies Record<string, SolutionDetail>;

const en: Record<keyof typeof tr, SolutionDetail> = {
  'kamera-sistemleri': {
    slug: 'kamera-sistemleri',
    title: 'Camera Systems',
    badge: 'Smart Security & Imaging',
    heroSubtitle: 'Crystal-clear detail and full control every second. Don\'t just watch over your security — command every detail.',
    bannerImage: 'assets/images/solutions/kamera-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/kamera-sistemleri-overview.webp',
    overviewBadge: 'AI & IVS-Powered Infrastructure',
    overviewHeading: 'Scalable IP Camera Systems and Intelligent Video Analytics',
    description1: 'We secure your facilities end to end with scalable, IP-based camera infrastructures. Using advanced image processing and AI-driven event detection, we handle anomaly detection, intrusion detection, person/vehicle classification and perimeter breach scenarios in real time.',
    description2: 'From site survey and design to installation, commissioning and integrated monitoring, we deliver turnkey solutions from a single source in line with international standards. With industrial cameras built for harsh environments, we keep critical facilities secure around the clock.',
    stats: [
      { value: '4K/8K', label: 'Ultra HD Resolution' },
      { value: '99.9%', label: 'Recording & Uptime' },
      { value: 'AI/IVS', label: 'AI-Powered Analytics' },
      { value: '24/7', label: 'Central Live Monitoring' }
    ],
    capabilities: [
      {
        title: 'IP Camera Solutions',
        description: 'Fixed, dome, PTZ, thermal and explosion-proof (Ex) industrial camera models for clear images in any conditions.',
        icon: 'camera'
      },
      {
        title: 'NVR & Recording Infrastructure',
        description: 'Professional high-capacity NVR servers and storage units with RAID redundancy for uninterrupted data retention.',
        icon: 'server'
      },
      {
        title: 'Video Analytics (AI / IVS)',
        description: 'Proactive threat detection with face recognition, license plate recognition, line crossing, abandoned object and crowd density analysis.',
        icon: 'cpu'
      },
      {
        title: 'Network & Storage (NAS/SAN)',
        description: 'Bandwidth planning, isolated security VLANs and high-speed centralized NAS/SAN storage integration.',
        icon: 'database'
      },
      {
        title: 'Cloud & Remote Monitoring',
        description: 'Manage every camera from a single dashboard, anywhere in the world, through a secure encrypted mobile app and web console.',
        icon: 'cloud'
      },
      {
        title: 'Cybersecurity & Access Control',
        description: 'End-to-end encryption, two-factor authentication, user role matrices and certified protection against cyberattacks.',
        icon: 'shield'
      }
    ],
    technicalHighlights: [
      'Up to 70% bandwidth and storage savings with H.265+ smart video compression',
      'IP67 and IK10 vandal-resistant, armored outdoor housings',
      'Bidirectional automation integration with SCADA, fire detection and card access systems',
      'Starlight and thermal sensors for low-light conditions and total darkness'
    ],
    featuresList: [
      'IP Camera Solutions (fixed, dome, PTZ, thermal)',
      'NVR & Recording Infrastructure',
      'Video Analytics (AI/IVS) & Event Management',
      'Network & Storage (NAS/SAN, bandwidth planning)',
      'Cloud Monitoring, Mobile Access & Remote Management',
      'Cybersecurity & Access Authorization'
    ]
  },

  'haberlesme-sistemleri': {
    slug: 'haberlesme-sistemleri',
    title: 'Communication Systems',
    badge: 'Always-On Enterprise Network Infrastructure',
    heroSubtitle: 'Seamless connectivity without borders: a communication network that stays up wherever you are, even in the toughest conditions.',
    bannerImage: 'assets/images/solutions/haberlesme-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/haberlesme-sistemleri-overview.webp',
    overviewBadge: 'End-to-End Industrial Communications',
    overviewHeading: 'Wide-Area Communications, Fiber Backbones and Industrial IoT Networks',
    description1: 'We design, build and manage end-to-end communication infrastructures that deliver uninterrupted video, voice and data across demanding sites. From fiber backbones to PtP/PtMP wireless links, and from radio/trunking solutions to LTE/5G and IoT/LoRaWAN networks, we bring different technologies together in a single architecture.',
    description2: 'With low latency, high availability and secure encryption policies, we safeguard operational continuity. Our engineering team handles every stage in-house, from site surveys and RF planning to turnkey installation, 24/7 active monitoring and preventive maintenance.',
    stats: [
      { value: '100 Gbps', label: 'Fiber Throughput' },
      { value: '< 2 ms', label: 'Ultra-Low Latency' },
      { value: '50+ km', label: 'PtP Wireless Range' },
      { value: '24/7', label: 'Active Network Monitoring' }
    ],
    capabilities: [
      {
        title: 'Network Design & Optimization',
        description: 'QoS prioritization, enterprise VLAN segmentation and an architecture that keeps data flowing under heavy traffic.',
        icon: 'network'
      },
      {
        title: 'Fiber Optic Infrastructure',
        description: 'FTTx projects, redundant ring topology design, fusion splicing and precision OTDR certification testing.',
        icon: 'zap'
      },
      {
        title: 'PtP & PtMP Wireless Links',
        description: 'High-bandwidth wireless data transmission over many kilometers, in both line-of-sight (LOS) and challenging non-line-of-sight (NLOS) terrain.',
        icon: 'wifi'
      },
      {
        title: 'Radio & Trunking Systems',
        description: 'DMR and TETRA-based professional radio communications with emergency channels and wide-coverage repeaters.',
        icon: 'radio'
      },
      {
        title: 'LoRaWAN Sensor Networks',
        description: 'Low-power IoT sensor networks that run for years on battery and transmit telemetry over many kilometers.',
        icon: 'satellite'
      },
      {
        title: 'Industrial IoT & Telemetry',
        description: 'Secure, encrypted, bidirectional communication between PLCs, SCADA, remote field equipment and central servers.',
        icon: 'cpu'
      }
    ],
    technicalHighlights: [
      'Zero-downtime tolerance with a custom redundant (ring / mesh) backbone architecture',
      'Military-grade AES-256 data encryption and firewall protection',
      'Industrial switch hardware built for extreme heat, electromagnetic interference and dusty sites',
      'Automatic alarm notifications on link failures and anomalies via SNMP and central NMS software'
    ],
    featuresList: [
      'Network Design & Optimization (QoS, VLAN, segmentation)',
      'Fiber Optic Infrastructure (FTTx, ring/topology design)',
      'Point-to-Point (PtP) / Point-to-Multipoint (PtMP) Wireless Links',
      'Radio & Trunking Systems',
      'LoRaWAN Solutions',
      'Internet of Things (IoT) Solutions'
    ]
  },

  'ses-sistemleri': {
    slug: 'ses-sistemleri',
    externalUrl: BEESES_URL,
    productGroup: 'ses-sistemleri',
    title: 'Sound Systems',
    badge: 'Professional Acoustics & Audio Distribution',
    heroSubtitle: 'Where perfect acoustics meets engineering: you won\'t just hear the sound, you\'ll feel its depth at every frequency.',
    bannerImage: 'assets/images/solutions/ses-sistemleri-banner.webp',
    overviewImage: 'assets/images/solutions/ses-sistemleri-overview.webp',
    overviewBadge: 'Turkish Engineering & R&D',
    overviewHeading: 'Industrial Audio Distribution, Emergency Public Address and Custom-Designed Amplifiers',
    description1: 'For those who want every corner to sound naturally clear, we offer high-tech products engineered and built in Turkey. Refined through extensive R&D, our designs deliver realistic, powerful sound across all frequencies, so your music and announcements come through more vivid, clear and pure than ever.',
    description2: 'Our products come as a complete package with customizable finishes, tailored sound tuning and after-sales technical support. We provide EN 54-certified emergency public address solutions with fire alarm integration for factories, campuses, tunnels and large industrial facilities.',
    stats: [
      { value: 'EN 54', label: 'Fire & Evacuation Certified' },
      { value: 'Hi-Fi', label: 'Lossless Acoustic Clarity' },
      { value: 'Class D', label: 'High Energy Efficiency' },
      { value: 'Multi-Zone', label: 'IP Matrix Management' }
    ],
    capabilities: [
      {
        title: 'Custom Amplifier Manufacturing',
        description: 'Professional amplifiers built on high-efficiency Class D circuit architecture in custom aluminum heatsink enclosures.',
        icon: 'volume'
      },
      {
        title: 'Custom Acoustic Engineering',
        description: 'Optimal loudspeaker placement based on reverberation and speech intelligibility simulations tailored to your facility\'s architecture.',
        icon: 'sliders'
      },
      {
        title: 'IP Emergency PA Systems',
        description: 'EN 54-16 certified infrastructure that automatically broadcasts evacuation messages during fires and emergencies.',
        icon: 'bell'
      },
      {
        title: 'Multi-Zone Distribution',
        description: 'Central touchscreen or software control matrices delivering independent audio streams to separate buildings or workshops.',
        icon: 'grid'
      },
      {
        title: 'Portable Field Audio Units',
        description: 'Battery-powered, weatherproof, high-output mobile loudspeakers for rough terrain and outdoor operations.',
        icon: 'briefcase'
      },
      {
        title: 'Technical Support & Maintenance',
        description: 'Periodic acoustic measurements, cable testing and 24/7 service support to keep systems running flawlessly.',
        icon: 'wrench'
      }
    ],
    technicalHighlights: [
      'Guaranteed speech intelligibility even in noisy industrial environments (STI > 0.60)',
      'Ambient noise sensing microphones that automatically adjust volume to background noise levels',
      'Full integration with fire detection panels via dry contacts and IP communication protocols',
      'Remote network access, audio recording archives and scheduled music/bell automation'
    ],
    featuresList: [
      'Amplifier Manufacturing',
      'Custom Amplifier Design Services',
      'Technical Support & Maintenance',
      'Portable Audio Units'
    ]
  },

  'maden-ekipmanlari': {
    slug: 'maden-ekipmanlari',
    productGroup: 'maden-ekipmani',
    title: 'Mining Equipment',
    badge: 'ATEX & Ex-Certified Safety',
    heroSubtitle: 'Reliable light in the darkest, most hazardous sites: unwavering illumination built for the toughest conditions.',
    bannerImage: 'assets/images/solutions/maden-ekipmanlari-banner.webp',
    overviewImage: 'assets/images/solutions/maden-ekipmanlari-overview.webp',
    overviewBadge: 'Heavy-Duty & Underground Safety',
    overviewHeading: 'Miner Cap Lamps and Tunnel Lighting Built for Harsh Underground Conditions',
    description1: 'We manufacture rechargeable miner cap lamps and mine lighting fixtures designed for the demanding conditions of underground mining. Adhering to strict protection and safety standards, our products meet explosion-proof (Ex) requirements for hazardous atmospheres.',
    description2: 'With long-lasting batteries, powerful light output and rugged housings, we help operations run safely, efficiently and without interruption. Resistant to dust, water, mud and impact, our products are a vital safeguard for underground workers.',
    stats: [
      { value: 'ATEX', label: 'Explosion Safety Certified' },
      { value: '16+ Hours', label: 'Continuous Operation' },
      { value: 'IP68', label: 'Fully Dust & Waterproof' },
      { value: 'IK10', label: 'Heavy Impact Resistance' }
    ],
    capabilities: [
      {
        title: 'Rechargeable Miner Cap Lamps',
        description: 'ATEX and IECEx-approved, ergonomic, lightweight, high-lumen cap lamps fully compatible with safety helmets.',
        icon: 'sun'
      },
      {
        title: 'Tunnel & Gallery LED Lighting',
        description: 'Certified explosion-proof luminaires for hazardous areas with methane and coal dust (Zone 1 / Zone 21).',
        icon: 'lightbulb'
      },
      {
        title: 'Heavy-Duty Armored Housing',
        description: 'Corrosion-resistant aluminum alloy and polycarbonate lens for maximum resistance to vibration and crushing.',
        icon: 'shield'
      },
      {
        title: 'Smart Charging Stations',
        description: 'Centralized charging racks that safely charge hundreds of lamps simultaneously and monitor battery health.',
        icon: 'battery-charging'
      },
      {
        title: 'Location Tracking Module (RFID / LoRa)',
        description: 'Integrated chip that reports an underground miner\'s real-time location to the surface control center in emergencies.',
        icon: 'map-pin'
      },
      {
        title: 'Emergency SOS Flasher',
        description: 'Red warning light and powerful strobe distress signal, triggered automatically or manually in danger.',
        icon: 'alert-triangle'
      }
    ],
    technicalHighlights: [
      'Approved for use in gassy coal and metal mines with Group I M1 / M2 and Group II ATEX certification',
      'Special optics providing both wide-angle work lighting and a 150+ meter long-range spotlight mode',
      'Microprocessor-controlled overcurrent, overvoltage and short-circuit protection layers in Li-ion batteries',
      'Stable luminous flux without performance loss in extreme site temperatures from -20°C to +60°C'
    ],
    featuresList: [
      'Rechargeable Cap Lamps (ATEX-compliant design, high protection and safety)',
      'Long battery life, ergonomic use',
      'High lumen output, uniform light distribution',
      'In-Tunnel LED Lighting (safety-focused solutions for explosive atmospheres)',
      'Rugged luminaires protected against water, dust, humidity and impact',
      'Energy-efficient, long-life LED modules'
    ]
  },

  'guc-elektronigi': {
    slug: 'guc-elektronigi',
    title: 'Power Electronics',
    badge: 'Uninterrupted & Smart Energy Management',
    heroSubtitle: 'Uninterrupted, scalable energy that powers the future: highly reliable performance that never stops for your critical operations.',
    bannerImage: 'assets/images/solutions/guc-elektronigi-banner.webp',
    overviewImage: 'assets/images/solutions/guc-elektronigi-overview.webp',
    overviewBadge: 'Piltek & Industrial Power Systems',
    overviewHeading: 'Custom Battery Packs, DC-DC / AC-DC Converters and Smart Energy Solutions',
    description1: 'We design and manufacture custom battery packs, DC-DC and AC-DC converters and charging modules. We optimize cell configurations for target capacity and runtime, delivering long-lasting energy solutions with safe BMS, thermal management and rugged mechanical design.',
    description2: 'On the AC-DC and DC-DC side, we develop high-efficiency modules matched to the required input/output ratings and equipped with comprehensive protection circuits, managing project-based integration and testing end to end.',
    stats: [
      { value: '96%+', label: 'Conversion Efficiency' },
      { value: '3000+', label: 'Charge Cycle Life' },
      { value: 'Smart BMS', label: 'Cell Balancing & Protection' },
      { value: 'CAN / RS485', label: 'Industrial Data Bus' }
    ],
    capabilities: [
      {
        title: 'Custom Battery Pack Design',
        description: 'LiFePO4 and Li-ion battery packs built to customer-specific voltage, capacity and mechanical form factor.',
        icon: 'battery'
      },
      {
        title: 'Smart Battery Management (BMS)',
        description: 'In-house BMS boards with cell voltage balancing and protection against overcurrent, overtemperature and deep discharge.',
        icon: 'cpu'
      },
      {
        title: 'DC-DC Converters',
        description: 'Galvanically isolated, low-ripple power modules that operate across wide input voltage ranges.',
        icon: 'refresh-cw'
      },
      {
        title: 'AC-DC Industrial Power Units',
        description: 'Uninterruptible power and rectifier solutions with power factor correction (PFC) that maintain performance at high temperatures.',
        icon: 'zap'
      },
      {
        title: 'Thermal & Mechanical Engineering',
        description: 'Optimized heat dissipation channels that extend cell life, in rugged, vibration-resistant aluminum housings.',
        icon: 'layers'
      },
      {
        title: 'Field Testing & Certification',
        description: 'EMC, EMI, short-circuit and thermal stress testing with engineering reports fully compliant with international standards.',
        icon: 'check-circle'
      }
    ],
    technicalHighlights: [
      'Wide operating temperature range (-30°C to +65°C) in a silent, compact, passively cooled design',
      'Real-time voltage, temperature and SoC (State of Charge) monitoring via CAN bus, Modbus RTU and Bluetooth',
      'Modular cell architecture for easy capacity expansion and fast servicing',
      'Microsecond circuit-breaker protection against reverse polarity, overvoltage and overcurrent'
    ],
    featuresList: [
      'Custom Battery Packs: cell architecture (series/parallel), capacity and runtime optimization',
      'Advanced BMS, balancing, current and thermal protection mechanisms',
      'Mechanical enclosure, thermal design and connector customization',
      'AC-DC and DC-DC Converters: custom input/output voltage and current specifications',
      'High efficiency, low ripple/EMI and galvanic isolation',
      'Comprehensive protection circuits and remote monitoring interfaces'
    ]
  },

  'kontrol-merkezi': {
    slug: 'kontrol-merkezi',
    title: 'Control Center Solutions',
    badge: '24/7 Uninterrupted Command & Monitoring',
    heroSubtitle: 'A management architecture that brings order to complexity: flawless synchronization of every system at the heart of strategic decision-making.',
    bannerImage: 'assets/images/solutions/kontrol-merkezi-banner.webp',
    overviewImage: 'assets/images/solutions/kontrol-merkezi-overview.webp',
    overviewBadge: 'Command & Control and Video Walls',
    overviewHeading: 'Operator Consoles, Video Walls and Integrated Automation Architecture',
    description1: 'We design, build and commission control centers end to end for organizations running critical operations. We combine workspaces optimized for operator ergonomics, acoustics and lighting with DLP/LED video walls, multi-source display management, KVM and automation infrastructure.',
    description2: 'By building the server room, cabling, power and cooling, and cybersecurity layers on a redundant architecture, we deliver 24/7 continuity, traceability and scalability.',
    stats: [
      { value: '24/7', label: 'Uninterrupted Operation' },
      { value: 'ISO 11064', label: 'Ergonomics & Design Standard' },
      { value: 'Zero-Latency', label: 'KVM Video Transmission' },
      { value: 'MicroLED', label: 'High-Brightness Video Wall' }
    ],
    capabilities: [
      {
        title: 'Architecture & Ergonomic Design',
        description: 'Operator desks, sightlines, acoustic insulation, circadian lighting and room layouts designed for 24/7 comfort.',
        icon: 'layout'
      },
      {
        title: 'Video Walls',
        description: 'Large-scale multi-window display systems with DLP cubes, ultra-narrow bezel LCDs and seamless MicroLED screens.',
        icon: 'monitor'
      },
      {
        title: 'KVM & Automation Matrices',
        description: 'Zero-latency KVM matrix switching to control dozens of servers instantly from a single keyboard and mouse.',
        icon: 'sliders'
      },
      {
        title: 'Server Room Infrastructure',
        description: 'Rack cabinets, redundant UPS, PDUs, precision in-row cooling and gas-based fire suppression.',
        icon: 'server'
      },
      {
        title: 'Structured Cabling & Fiber Backbone',
        description: 'Cat6A/Cat7 and multimode/single-mode fiber links, isolated backbone switches and firewalls.',
        icon: 'git-branch'
      },
      {
        title: 'Integration & Commissioning',
        description: 'Unifying SCADA, CCTV, GIS mapping and alarm software on a single shared control display.',
        icon: 'settings'
      }
    ],
    technicalHighlights: [
      'Engineering and architectural drawings fully compliant with the ISO 11064 control center ergonomics standard',
      'Zero power interruption with redundant N+1 UPS and secondary generator changeover',
      'Scenario-based emergency automation: when a threat is detected, the relevant cameras and alarms open automatically on the main wall',
      'Motorized height adjustment and built-in cable management channels in operator consoles'
    ],
    featuresList: [
      'Architecture & Ergonomic Design (operator desks, sightlines, acoustics and lighting)',
      'Video Walls & Display Systems (DLP/LED/LCD video walls, multi-source display management)',
      'Control & Automation Systems (KVM matrices, touch control panels, dashboards)',
      'Server Room Infrastructure (rack cabinets, UPS, PDU, in-row cooling and environmental monitoring)',
      'Cabling & Network Infrastructure (structured cabling, fiber/copper planning, VLAN/QoS)',
      'Continuity & Security (24/7 operations, disaster recovery, CCTV integration and log management)'
    ]
  },

  'elektrikli-arazi-araci': {
    slug: 'elektrikli-arazi-araci',
    title: 'Electric Off-Road Vehicle',
    badge: 'İocar & Green Mobility Technologies',
    heroSubtitle: 'We combine the raw power of the field with the smart data of the future, pushing technology to its limits for operational excellence.',
    bannerImage: 'assets/images/solutions/elektrikli-arazi-araci-banner.webp',
    overviewImage: 'assets/images/solutions/elektrikli-arazi-araci-overview.webp',
    overviewBadge: 'Zero Emissions & 4x4 Power',
    overviewHeading: 'A Modular, Rugged Electric Platform Built for Tough Terrain',
    description1: 'Our electric off-road vehicle project (İocar) is being developed around sustainable power transmission, versatile load-carrying capability and a modular structure suited to demanding field conditions. Our design approach brings together a 4x4 drive architecture, a high-strength chassis and functional body solutions.',
    description2: 'It is designed for a wide range of uses, from vineyards and orchards to municipal parks departments, forestry and rural field operations. It offers compatibility with alternative energy infrastructure for on-site charging, zero emissions, a low noise profile and easy maintenance. Contact us to explore partnership and dealership opportunities.',
    stats: [
      { value: '4x4', label: 'Smart Four-Wheel Drive' },
      { value: 'Zero', label: 'Carbon Emissions' },
      { value: '40%+', label: 'Gradeability' },
      { value: '100+ km', label: 'Range per Charge' }
    ],
    capabilities: [
      {
        title: 'High-Torque Electric Motor',
        description: 'Brushless electric motors that deliver maximum torque at low RPM for smooth starts, even under heavy loads.',
        icon: 'zap'
      },
      {
        title: '4x4 Independent Drive System',
        description: 'Smart locking-differential power transfer that prevents slipping in mud, sand, rocky ground and steep slopes.',
        icon: 'compass'
      },
      {
        title: 'Modular Body Options',
        description: 'Configurable upper body to suit your needs: tipper cargo bed, personnel cabin, spraying or firefighting equipment.',
        icon: 'box'
      },
      {
        title: 'Zero Emissions & Silent Operation',
        description: 'Safe for people, wildlife and the environment in indoor areas, greenhouses, tourist facilities and nature reserves.',
        icon: 'feather'
      },
      {
        title: 'Solar & Alternative Charging Support',
        description: 'On-site charging with solar power and portable batteries at remote farms and mine sites without grid access.',
        icon: 'sun'
      },
      {
        title: 'Low Maintenance & Local Support',
        description: '80% fewer moving parts than internal combustion engines, low maintenance costs and fast spare parts availability.',
        icon: 'tool'
      }
    ],
    technicalHighlights: [
      'Reinforced, electrostatically powder-coated tubular steel chassis for superior impact and corrosion resistance',
      'IP67-sealed lithium battery pack for safe crossing of wet and muddy terrain',
      'Regenerative braking that automatically recharges the battery on downhill runs',
      'Fast, safe charging from a standard 220V household outlet or an industrial charging station'
    ],
    featuresList: [
      '4x4 Drive Architecture & Rugged Field Durability',
      'Sustainable Power Transmission & Zero Carbon Footprint',
      'Versatile Load Carrying & Modular Body Structure',
      'On-Site Charging & Alternative Energy Compatibility',
      'Low Noise Profile & Vibration-Free Ride Comfort',
      'Extensive Dealership & Corporate Partnership Opportunities'
    ]
  }
};

export const SOLUTIONS_DATA: Record<Lang, Record<string, SolutionDetail>> = { tr, en };
