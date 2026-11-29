// Single source of truth for Iotek contact channels (footer, mobile menu, social FAB).
// Social accounts match the current iotek.com.tr site.

export const CONTACT = {
  phone: {
    display: '+90 533 501 29 29',
    href: 'tel:+905335012929'
  },
  email: 'info@iotek.com.tr',
  /**
   * WhatsApp number in international format without "+" or spaces (e.g. '905321234567').
   * The WhatsApp button is hidden while this is null.
   */
  whatsapp: '905335012929' as string | null,
  social: {
    instagram: 'https://www.instagram.com/iotekcorp/',
    linkedin: 'https://www.linkedin.com/company/iotekcorp/',
    youtube: 'https://www.youtube.com/channel/UC8H2WYNX7a5_DyJ2W5ij83A',
    facebook: 'https://www.facebook.com/iotekcorp/'
  }
};

export function whatsappUrl(number: string): string {
  return `https://wa.me/${number}`;
}
