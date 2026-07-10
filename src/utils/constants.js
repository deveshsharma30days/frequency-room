export const WHATSAPP_NUMBER = '919870539931'

export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`

export const whatsappLink = (message = 'Hi Frequency Room, I want to book a session.') =>
  `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`

export const WHATSAPP_BOOK = whatsappLink(
  'Hi Frequency Room, I want to book a session.'
)

export const WHATSAPP_FIRST_TAKE = whatsappLink(
  'Hi Frequency Room, I want to book a First Take Session.'
)

export const WHATSAPP_RECORDING = whatsappLink(
  'Hi Frequency Room, I want to book a Standard Recording session.'
)

export const WHATSAPP_RELEASE_READY = whatsappLink(
  'Hi Frequency Room, I want to book a Release Ready Session.'
)

export const WHATSAPP_ARTIST_PLAN = whatsappLink(
  'Hi Frequency Room, I want to join the Artist Plan.'
)

export const INSTAGRAM_URL = 'https://instagram.com/frequencyroom.in'
export const INSTAGRAM_HANDLE = '@frequencyroom.in'
export const PHONE_DISPLAY = '(+91) 9870539931'

// Frequency Room artists — photos live in /public as 1.jpeg–6.jpeg
export const ARTISTS = [
  {
    name: 'Raag Seth',
    image: '/1.jpeg',
    imageClassName: 'scale-110',
    bio: 'Independent music artist exploring original sound through creativity, collaboration, and authentic expression.',
    instagram: 'https://instagram.com',
  },
  {
    name: 'Shubh',
    image: '/2.jpeg',
    imageClassName: 'scale-110 origin-bottom-right object-[78%_88%]',
    bio: 'An independent artist creating new-school rap with real emotions and fresh vibes.',
    instagram: 'https://instagram.com',
  },
  {
    name: 'DaveDevv',
    image: '/6.jpeg',
    bio: 'Blending new-school soundscapes with honest expression and fearless individuality.',
    instagram: 'https://instagram.com',
  },
  {
    name: 'Devesh',
    image: '/5.jpeg',
    bio: 'A classical artist pursuing Banaras Gharana, exploring new genres, coming into hip hop.',
    instagram: 'https://instagram.com',
  },
  {
    name: 'Sandeep Ray',
    image: '/3.jpeg',
    bio: 'An independent artist creating soulful music inspired by indie expression and Bollywood melodies.',
    instagram: 'https://instagram.com',
  },
  {
    name: 'YARA',
    image: '/4.jpeg',
    bio: 'Blending melodies and hip-hop into honest, emotionally driven music.',
    instagram: 'https://instagram.com',
  },
]

export const NAV_LINKS = [
  { label: 'Home', href: '/', isRoute: true },
  { label: 'Experience', href: '/experience', isRoute: true },
  { label: 'Services', href: '/services', isRoute: true },
  { label: 'Artists', href: '/artists', isRoute: true },
  { label: 'Membership', href: '/membership', isRoute: true },
  { label: 'Studio Rules', href: '/studio-rules', isRoute: true },
  { label: 'Community', href: '/about', isRoute: true },
  { label: 'Contact', href: '/contact', isRoute: true },
]

export const FOOTER_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Experience', href: '/experience' },
  { label: 'Services', href: '/services' },
  { label: 'Artists', href: '/artists' },
  { label: 'Membership', href: '/membership' },
  { label: 'Studio Rules', href: '/studio-rules' },
  { label: 'Community', href: '/about' },
  { label: 'Contact', href: '/contact' },
]
