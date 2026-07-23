export const site = {
  name: 'Growing On',
  tagline: 'Nature-Based Support & Services',
  url: 'https://growingon.com.au',
  phone: '0432 360 110',
  phoneHref: 'tel:+61432360110',
  email: 'hello@growingon.com.au',
  emailHref: 'mailto:hello@growingon.com.au',
  serviceArea: 'Adelaide and surrounds',
  abn: '70 233 433 003',
  logo: '/logo.jpg',
  description:
    'Growing On combines professional horticultural services with person-centred, nature-based support throughout Adelaide and surrounding areas.',
} as const;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/nature-based-support', label: 'Nature-Based Support' },
  { href: '/horticultural-services', label: 'Horticultural Services' },
  { href: '/about', label: 'About' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
] as const;
