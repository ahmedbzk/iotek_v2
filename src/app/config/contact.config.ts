
export const CONTACT = {
  phone: {
    display: '+90 533 501 29 29',
    href: 'tel:+905335012929'
  },
  email: 'info@iotek.com.tr',
  whatsapp: '905335012929' as string | null
};

export function whatsappUrl(number: string): string {
  return `https://wa.me/${number}`;
}
