// Subject option values stay Turkish in both languages so submitted data is identical
const SUBJECT_VALUES = [
  'Servis',
  'Teknik Destek',
  'Pazarlama',
  'Satış',
  'Muhasebe',
  'Kamera Sistemleri',
  'Ses Sistemleri',
  'Haberleşme Sistemleri',
  'Maden Ekipmanları',
  'Güç Elektroniği',
  'Elektrikli Arazi Aracı',
  'Kontrol Merkezi Çözümleri',
  'Genel Bilgi'
] as const;

type SubjectValue = (typeof SUBJECT_VALUES)[number];

/** Preselected subject; the form also returns to it after a reset */
export const DEFAULT_SUBJECT: SubjectValue = 'Genel Bilgi';

const SUBJECT_LABELS_EN: Record<SubjectValue, string> = {
  'Servis': 'Service',
  'Teknik Destek': 'Technical Support',
  'Pazarlama': 'Marketing',
  'Satış': 'Sales',
  'Muhasebe': 'Accounting',
  'Kamera Sistemleri': 'Camera Systems',
  'Ses Sistemleri': 'Sound Systems',
  'Haberleşme Sistemleri': 'Communication Systems',
  'Maden Ekipmanları': 'Mining Equipment',
  'Güç Elektroniği': 'Power Electronics',
  'Elektrikli Arazi Aracı': 'Electric Off-Road Vehicle',
  'Kontrol Merkezi Çözümleri': 'Control Center Solutions',
  'Genel Bilgi': 'General Information'
};

const tr = {
  name: {
    label: 'Ad Soyad',
    placeholder: 'Adınız Soyadınız',
    required: 'Lütfen adınızı ve soyadınızı giriniz.',
    minlength: 'Ad soyad en az 2 karakter olmalıdır.',
    maxlength: 'Ad soyad en fazla 100 karakter olabilir.'
  },
  company: {
    label: 'Firma',
    placeholder: 'Firma adı (opsiyonel)',
    maxlength: 'Firma adı en fazla 100 karakter olabilir.'
  },
  email: {
    label: 'E-posta',
    placeholder: 'email@sirket.com',
    required: 'Lütfen e-posta adresinizi giriniz.',
    invalid: 'Lütfen geçerli bir e-posta adresi giriniz.'
  },
  phone: {
    label: 'Telefon',
    placeholder: '0 (5xx) xxx xx xx',
    invalid: 'Lütfen geçerli bir telefon numarası giriniz.'
  },
  subject: {
    label: 'Konu',
    required: 'Lütfen bir konu seçiniz.',
    options: SUBJECT_VALUES.map(value => ({ value, label: value as string }))
  },
  message: {
    label: 'Mesaj',
    placeholder: 'Size nasıl yardımcı olabiliriz?',
    required: 'Lütfen mesajınızı giriniz.',
    minlength: 'Mesajınız en az 10 karakter olmalıdır.',
    maxlength: 'Mesajınız en fazla 2000 karakter olabilir.'
  },
  file: {
    label: 'Dosya Ekleyin',
    hint: 'Yalnızca PDF, en fazla 10 MB (opsiyonel)',
    fileType: 'Yalnızca PDF dosyası yükleyebilirsiniz.',
    fileSize: 'Dosya boyutu en fazla 10 MB olabilir.',
    remove: 'Dosyayı kaldır'
  },
  consent: {
    before: 'Kişisel verilerimin ',
    link: 'Gizlilik Politikası',
    after: ' kapsamında işlenmesini kabul ediyorum.',
    required: 'Devam etmek için onay vermeniz gerekmektedir.'
  },
  optional: 'opsiyonel',
  required: 'zorunlu',
  submit: 'Mesaj Gönder',
  sending: 'Gönderiliyor...',
  success: 'Mesajınız başarıyla gönderildi! Sizinle en kısa sürede iletişime geçeceğiz.',
  error: 'Mesajınız gönderilemedi. Lütfen daha sonra tekrar deneyin veya info@iotek.com.tr adresine yazın.',
  rateLimited: 'Kısa sürede çok fazla mesaj gönderildi. Lütfen birkaç dakika sonra tekrar deneyin.',
  invalidSummary: 'Lütfen işaretli alanları kontrol ediniz.'
};

const en: typeof tr = {
  name: {
    label: 'Full Name',
    placeholder: 'Your full name',
    required: 'Please enter your full name.',
    minlength: 'Your name must be at least 2 characters.',
    maxlength: 'Your name can be at most 100 characters.'
  },
  company: {
    label: 'Company',
    placeholder: 'Company name (optional)',
    maxlength: 'Company name can be at most 100 characters.'
  },
  email: {
    label: 'Email',
    placeholder: 'email@company.com',
    required: 'Please enter your email address.',
    invalid: 'Please enter a valid email address.'
  },
  phone: {
    label: 'Phone',
    placeholder: '+90 5xx xxx xx xx',
    invalid: 'Please enter a valid phone number.'
  },
  subject: {
    label: 'Subject',
    required: 'Please select a subject.',
    options: SUBJECT_VALUES.map(value => ({ value, label: SUBJECT_LABELS_EN[value] }))
  },
  message: {
    label: 'Message',
    placeholder: 'How can we help you?',
    required: 'Please enter your message.',
    minlength: 'Your message must be at least 10 characters.',
    maxlength: 'Your message can be at most 2000 characters.'
  },
  file: {
    label: 'Attach a File',
    hint: 'PDF only, up to 10 MB (optional)',
    fileType: 'Only PDF files can be uploaded.',
    fileSize: 'The file can be at most 10 MB.',
    remove: 'Remove file'
  },
  consent: {
    before: 'I agree to the processing of my personal data in accordance with the ',
    link: 'Privacy Policy',
    after: '.',
    required: 'You need to give your consent to continue.'
  },
  optional: 'optional',
  required: 'required',
  submit: 'Send Message',
  sending: 'Sending...',
  success: 'Your message has been sent successfully! We will get back to you as soon as possible.',
  error: 'Your message could not be sent. Please try again later or email us at info@iotek.com.tr.',
  rateLimited: 'Too many messages were sent in a short time. Please try again in a few minutes.',
  invalidSummary: 'Please check the highlighted fields.'
};

export const CONTACT_FORM_I18N = { tr, en };
