export interface LegalSection {
  heading: string;
  paragraphs: string[];
  items?: string[];
}

export interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

const CONTACT_EMAIL = 'info@iotek.com.tr';
const ADDRESS_TR = 'Oruçreis Mah. Giyimkent Sitesi 16. Sokak, No:112-114, 34235 Esenler/İstanbul';
const ADDRESS_EN = 'Oruçreis Mah. Giyimkent Sitesi 16. Sokak, No:112-114, 34235 Esenler/Istanbul, Türkiye';

const tr = {
  lastUpdated: 'Son güncelleme: Ekim 2026',
  docs: {
    privacy: {
      title: 'Gizlilik Politikası',
      intro: 'İotek Teknoloji olarak kişisel verilerinizin güvenliğine önem veriyoruz. Bu politika, web sitemizi ziyaret ettiğinizde ve bizimle iletişime geçtiğinizde kişisel verilerinizin 6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") kapsamında nasıl işlendiğini açıklar.',
      sections: [
        {
          heading: 'Veri Sorumlusu',
          paragraphs: [`Kişisel verileriniz, veri sorumlusu sıfatıyla İotek Teknoloji (${ADDRESS_TR}) tarafından işlenmektedir.`]
        },
        {
          heading: 'İşlenen Kişisel Veriler',
          paragraphs: ['Web sitemiz üzerinden aşağıdaki veriler işlenebilir:'],
          items: [
            'İletişim formları aracılığıyla paylaştığınız ad soyad, e-posta adresi, telefon numarası, firma bilgisi ve mesaj içeriği',
            'Talebinize eklediğiniz dosyalar',
            'IP adresi, tarayıcı türü ve ziyaret zamanı gibi teknik kayıtlar',
            'Dil tercihiniz gibi tarayıcınızda saklanan site ayarları'
          ]
        },
        {
          heading: 'İşleme Amaçları ve Hukuki Sebepler',
          paragraphs: ['Kişisel verileriniz; taleplerinizi yanıtlamak, teklif hazırlamak, sözleşme süreçlerini yürütmek, hizmet kalitesini ve site güvenliğini sağlamak ile yasal yükümlülüklerimizi yerine getirmek amaçlarıyla, KVKK madde 5\'te yer alan sözleşmenin kurulması, hukuki yükümlülük ve meşru menfaat hukuki sebeplerine dayanılarak işlenir.']
        },
        {
          heading: 'Verilerin Aktarılması',
          paragraphs: ['Kişisel verileriniz, yalnızca yukarıdaki amaçlarla sınırlı olarak ve gerekli güvenlik önlemleri alınarak barındırma ve e-posta hizmeti sağlayıcılarımıza, grup şirketlerimize ve talep halinde yetkili kamu kurumlarına aktarılabilir.']
        },
        {
          heading: 'Çerezler ve Tarayıcı Depolaması',
          paragraphs: ['Sitemiz, dil tercihinizi hatırlamak için tarayıcınızın yerel depolama alanını kullanır. Bu bilgi yalnızca cihazınızda tutulur ve bize gönderilmez. Tarayıcı ayarlarınızdan bu verileri dilediğiniz zaman silebilirsiniz.']
        },
        {
          heading: 'Saklama Süresi',
          paragraphs: ['Kişisel verileriniz, işleme amacının gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı süreleri boyunca saklanır; bu sürelerin sonunda silinir, yok edilir veya anonim hale getirilir.']
        },
        {
          heading: 'Haklarınız',
          paragraphs: ['KVKK madde 11 uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya silinmesini isteme, aktarıldığı üçüncü kişileri bilme ve işlemeye itiraz etme haklarına sahipsiniz.']
        },
        {
          heading: 'İletişim',
          paragraphs: [`Haklarınıza ilişkin taleplerinizi ${CONTACT_EMAIL} adresine e-posta göndererek veya yukarıdaki adresimize yazılı olarak iletebilirsiniz.`]
        }
      ]
    } as LegalDoc,
    terms: {
      title: 'Kullanım Koşulları',
      intro: 'Bu web sitesini kullanarak aşağıdaki koşulları kabul etmiş sayılırsınız. Koşulları kabul etmiyorsanız lütfen siteyi kullanmayınız.',
      sections: [
        {
          heading: 'Site İçeriği',
          paragraphs: ['Sitede yer alan ürün, çözüm ve hizmet bilgileri genel bilgilendirme amaçlıdır. Teknik özellikler önceden haber verilmeksizin değiştirilebilir; bağlayıcı bilgiler yalnızca resmi teklif ve sözleşmelerde yer alır.']
        },
        {
          heading: 'Fikri Mülkiyet',
          paragraphs: ['Sitedeki metin, görsel, logo, marka ve diğer tüm içerikler İotek Teknoloji\'ye veya ilgili hak sahiplerine aittir. Yazılı izin alınmadan kopyalanamaz, çoğaltılamaz veya ticari amaçla kullanılamaz.']
        },
        {
          heading: 'Üçüncü Taraf Bağlantıları',
          paragraphs: ['Sitemiz, grup şirketlerimize ve üçüncü taraflara ait web sitelerine (örneğin beesesaudio.com) bağlantılar içerebilir. Bu sitelerin içeriği ve gizlilik uygulamalarından ilgili site sahipleri sorumludur.']
        },
        {
          heading: 'Sorumluluğun Sınırlandırılması',
          paragraphs: ['İotek Teknoloji, sitenin kesintisiz veya hatasız çalışacağını garanti etmez ve site içeriğinin kullanımından doğabilecek doğrudan veya dolaylı zararlardan sorumlu tutulamaz.']
        },
        {
          heading: 'Değişiklikler ve Uygulanacak Hukuk',
          paragraphs: ['Bu koşullar önceden bildirimde bulunmaksızın güncellenebilir. Koşulların yorumlanmasında Türkiye Cumhuriyeti hukuku uygulanır; uyuşmazlıklarda İstanbul mahkemeleri ve icra daireleri yetkilidir.']
        },
        {
          heading: 'İletişim',
          paragraphs: [`Kullanım koşullarına ilişkin sorularınız için ${CONTACT_EMAIL} adresinden bize ulaşabilirsiniz.`]
        }
      ]
    } as LegalDoc
  }
};

const en: typeof tr = {
  lastUpdated: 'Last updated: October 2026',
  docs: {
    privacy: {
      title: 'Privacy Policy',
      intro: 'At Iotek Technology, we care about the security of your personal data. This policy explains how your personal data is processed when you visit our website or contact us, in accordance with the Turkish Personal Data Protection Law No. 6698 ("KVKK").',
      sections: [
        {
          heading: 'Data Controller',
          paragraphs: [`Your personal data is processed by Iotek Technology (${ADDRESS_EN}) as the data controller.`]
        },
        {
          heading: 'Personal Data We Process',
          paragraphs: ['The following data may be processed through our website:'],
          items: [
            'Name, email address, phone number, company details and message content you share through contact forms',
            'Files you attach to your request',
            'Technical records such as IP address, browser type and time of visit',
            'Site settings stored in your browser, such as your language preference'
          ]
        },
        {
          heading: 'Purposes and Legal Grounds',
          paragraphs: ['We process your personal data to respond to your requests, prepare quotations, carry out contractual processes, ensure service quality and site security, and fulfil our legal obligations, based on the legal grounds of contract performance, legal obligation and legitimate interest under Article 5 of the KVKK.']
        },
        {
          heading: 'Data Transfers',
          paragraphs: ['Your personal data may be shared, strictly for the purposes above and with appropriate security measures, with our hosting and email service providers, our group companies and, upon request, authorised public authorities.']
        },
        {
          heading: 'Cookies and Browser Storage',
          paragraphs: ['Our website uses your browser\'s local storage to remember your language preference. This information stays on your device and is not sent to us. You can delete it at any time from your browser settings.']
        },
        {
          heading: 'Retention Period',
          paragraphs: ['Your personal data is retained for as long as the processing purpose requires and for the limitation periods set out in applicable legislation, after which it is deleted, destroyed or anonymised.']
        },
        {
          heading: 'Your Rights',
          paragraphs: ['Under Article 11 of the KVKK, you have the right to learn whether your personal data is processed, request information about it, request its correction or deletion, know the third parties it has been transferred to, and object to its processing.']
        },
        {
          heading: 'Contact',
          paragraphs: [`You can send requests regarding your rights by email to ${CONTACT_EMAIL} or in writing to the address above.`]
        }
      ]
    },
    terms: {
      title: 'Terms of Use',
      intro: 'By using this website, you agree to the following terms. If you do not agree with them, please do not use the site.',
      sections: [
        {
          heading: 'Site Content',
          paragraphs: ['Product, solution and service information on this site is provided for general information only. Technical specifications may change without notice; binding information is provided only in official quotations and contracts.']
        },
        {
          heading: 'Intellectual Property',
          paragraphs: ['All texts, images, logos, trademarks and other content on this site belong to Iotek Technology or their respective owners. They may not be copied, reproduced or used for commercial purposes without written permission.']
        },
        {
          heading: 'Third-Party Links',
          paragraphs: ['Our site may contain links to websites of our group companies and third parties (for example, beesesaudio.com). The owners of those sites are responsible for their content and privacy practices.']
        },
        {
          heading: 'Limitation of Liability',
          paragraphs: ['Iotek Technology does not guarantee that the site will operate without interruption or errors and cannot be held liable for any direct or indirect damages arising from the use of its content.']
        },
        {
          heading: 'Changes and Governing Law',
          paragraphs: ['These terms may be updated without prior notice. They are governed by the laws of the Republic of Türkiye, and the courts and enforcement offices of Istanbul have jurisdiction over any disputes.']
        },
        {
          heading: 'Contact',
          paragraphs: [`For questions about these terms, contact us at ${CONTACT_EMAIL}.`]
        }
      ]
    }
  }
};

export const LEGAL_I18N = { tr, en };
