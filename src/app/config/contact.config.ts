// Single source of truth for Iotek contact channels (footer, mobile menu, social FAB).
// Social accounts match the current iotek.com.tr site.

export const CONTACT = {
  phone: {
    display: '0 (850) 203 4060',
    href: 'tel:+908502034060'
  },
  email: 'info@iotek.com.tr',
  /**
   * WhatsApp number in international format without "+" or spaces (e.g. '905321234567').
   * The WhatsApp button is hidden while this is null.
   */
  whatsapp: null as string | null,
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
