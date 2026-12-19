import {
  BatteryCharging,
  BriefcaseBusiness,
  Dumbbell,
  Flame,
  GraduationCap,
  Plane,
  Snowflake,
  Thermometer,
} from 'lucide-react'

/**
 * Single source of truth for commerce content.
 * Set `price` to a number (in INR) when launch pricing is finalised —
 * the product card, cart, subtotal and checkout summary update automatically.
 * With `price: null`, every surface shows the editable "₹ XXXX" placeholder.
 */
export const PRODUCT = {
  id: 'zormos-smart-thermos',
  name: 'ZORMOS Smart Thermos',
  shortName: 'ZORMOS',
  brand: 'Zomato',
  edition: 'Matte Black · Launch Edition',
  tagline: 'Your Temperature. Your Way.',
  price: null,
  pricePlaceholder: '₹ XXXX',
  maxQuantity: 9,
}

export function formatINR(value) {
  if (typeof value !== 'number' || Number.isNaN(value)) return PRODUCT.pricePlaceholder
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

export const NAV_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Features', href: '#features' },
  { label: 'Explore', href: '#explore' },
  { label: 'Moments', href: '#moments' },
  { label: 'Specs', href: '#specs' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO_STATS = [
  { value: '24H', label: 'Cold retention' },
  { value: '12H', label: 'Hot retention' },
  { value: 'LIVE', label: 'Temp display' },
  { value: 'POWER', label: 'Built-in bank' },
]

export const FEATURES = [
  {
    id: 'display',
    number: '01',
    title: 'DIGITAL TEMPERATURE DISPLAY',
    shortTitle: 'Display',
    description: 'Know the exact temperature of your drink with a built-in digital display.',
    icon: Thermometer,
    visual: {
      image: 'display',
      alt: 'Close-up of the ZORMOS digital temperature display reading 52 degrees',
      mode: 'cover',
      stat: 'LIVE',
      statLabel: 'Temperature, at a glance',
      hud: 'DISPLAY / ALWAYS IN VIEW',
      tint: 'neutral',
    },
  },
  {
    id: 'power',
    number: '02',
    title: 'BUILT-IN POWER BANK',
    shortTitle: 'Power Bank',
    description: 'Stay connected on the go with integrated emergency charging functionality.',
    icon: BatteryCharging,
    visual: {
      image: 'power',
      alt: 'Close-up of the integrated charging port and red indicator light on the ZORMOS base',
      mode: 'cover',
      stat: 'CHARGE',
      statLabel: 'Power when you need it',
      hud: 'POWER BANK / BUILT IN',
      tint: 'red',
    },
  },
  {
    id: 'cold',
    number: '03',
    title: '24-HOUR COLD RETENTION',
    shortTitle: '24H Cold',
    description: 'Enjoy refreshing cold drinks for up to 24 hours.',
    icon: Snowflake,
    visual: {
      image: 'side',
      alt: 'ZORMOS smart thermos in matte black with a cool blue glow',
      mode: 'contain',
      stat: '24H',
      statLabel: 'Cold retention',
      hud: 'COLD / REFRESHINGLY CHILLED',
      tint: 'cold',
    },
  },
  {
    id: 'hot',
    number: '04',
    title: '12-HOUR HOT RETENTION',
    shortTitle: '12H Hot',
    description: 'Keep your favourite beverages hot for up to 12 hours.',
    icon: Flame,
    visual: {
      image: 'hero',
      alt: 'ZORMOS smart thermos in matte black with a warm red glow',
      mode: 'contain',
      stat: '12H',
      statLabel: 'Hot retention',
      hud: 'HOT / STILL WARM, HOURS LATER',
      tint: 'hot',
    },
  },
]

export const SHOWCASE_VIEWS = [
  {
    id: 'front',
    number: '01',
    tab: 'FRONT',
    title: 'THE FRONT',
    image: 'hero',
    square: false,
    alt: 'Front view of the matte black ZORMOS smart thermos with digital temperature display',
    description:
      'Clean lines, a matte-black finish and a live digital display. This is the side of ZORMOS the world sees first.',
    hotspots: [
      {
        id: 'display',
        x: 30,
        y: 38,
        title: 'Live Temperature Display',
        text: 'A flush digital readout keeps the temperature of your drink in plain sight.',
      },
      {
        id: 'body',
        x: 65,
        y: 60,
        title: 'Double-Wall Insulation',
        text: 'Thermal engineering holds cold for up to 24 hours and heat for up to 12 hours.',
      },
      {
        id: 'ring',
        x: 35,
        y: 85.5,
        title: 'Signature Red Ring',
        text: 'A precision anodised accent that nods to Zomato and frames the base.',
      },
    ],
  },
  {
    id: 'side',
    number: '02',
    tab: 'SIDE',
    title: 'THE PROFILE',
    image: 'side',
    square: false,
    alt: 'Side profile view of the matte black ZORMOS smart thermos',
    description:
      'A slim cylindrical silhouette with a seamless finish. Designed to look at home on a desk, in a backpack or in your hand.',
    hotspots: [
      {
        id: 'lid',
        x: 66,
        y: 22.5,
        title: 'Precision-Sealed Lid',
        text: 'A clean screw-top lid crowned with a fine anodised Zomato-red ring.',
      },
      {
        id: 'profile',
        x: 35,
        y: 55,
        title: 'Minimal Profile',
        text: 'Balanced proportions and a soft-touch matte body, made for everyday carry.',
      },
      {
        id: 'base',
        x: 66,
        y: 85.5,
        title: 'Signature Red Ring',
        text: 'A thin metallic accent circles the base, echoing the lid seam above.',
      },
    ],
  },
  {
    id: 'display',
    number: '03',
    tab: 'DISPLAY',
    title: 'THE DISPLAY',
    image: 'display',
    square: true,
    alt: 'Macro close-up of the integrated digital temperature display and ZORMOS wordmark',
    description:
      'Precision, up close. A glossy pill-shaped display sits flush in the matte body, with soft-touch branding above and a whisper of red light below.',
    hotspots: [
      {
        id: 'readout',
        x: 65,
        y: 54,
        title: 'Integrated Digital Display',
        text: 'Crisp, high-contrast digits show the temperature of your drink at a glance.',
      },
      {
        id: 'collar',
        x: 42,
        y: 27,
        title: 'Anodised Red Collar',
        text: 'A machined aluminium ring adds a precise pop of Zomato red at the lid seam.',
      },
      {
        id: 'finish',
        x: 70,
        y: 82,
        title: 'Soft-Touch Finish',
        text: 'A velvety matte coating resists fingerprints and feels considered in the hand.',
      },
    ],
  },
  {
    id: 'power',
    number: '04',
    tab: 'POWER',
    title: 'THE POWER',
    image: 'power',
    square: true,
    alt: 'Close-up of the integrated power bank port with red LED indicator at the base of ZORMOS',
    description:
      'More than a flask. Tucked neatly into the base is an integrated power bank with a discreet charge indicator — emergency power, without the extra cable clutter.',
    hotspots: [
      {
        id: 'port',
        x: 40,
        y: 58,
        title: 'Built-In Power Bank',
        text: 'Integrated emergency charging keeps your essentials alive on the go.',
      },
      {
        id: 'led',
        x: 64,
        y: 57,
        title: 'Charge Indicator',
        text: 'A discreet red LED confirms charging status at a glance.',
      },
      {
        id: 'foot',
        x: 50,
        y: 73,
        title: 'Sealed Base',
        text: 'A sturdy, minimalist base with the signature red ring and a clean stance.',
      },
    ],
  },
]

export const LIFESTYLE = [
  {
    id: 'office',
    number: '01',
    title: 'OFFICE',
    description: 'Keep your coffee hot throughout your workday.',
    image: 'office',
    alt: 'Professional working at a sunlit desk with the ZORMOS smart thermos beside his laptop',
    icon: BriefcaseBusiness,
    position: 'center 64%',
  },
  {
    id: 'travel',
    number: '02',
    title: 'TRAVEL',
    description: 'Carry your favourite beverage wherever you go.',
    image: 'travel',
    alt: 'Traveller holding the ZORMOS smart thermos beside an airport window at golden hour',
    icon: Plane,
    position: 'center 40%',
  },
  {
    id: 'gym',
    number: '03',
    title: 'GYM',
    description: 'Keep your hydration refreshing.',
    image: 'gym',
    alt: 'ZORMOS smart thermos resting on a bench in a moody red-lit gym',
    icon: Dumbbell,
    position: 'center 55%',
  },
  {
    id: 'college',
    number: '04',
    title: 'COLLEGE',
    description: 'A smart companion for your daily routine.',
    image: 'college',
    alt: 'University student on campus holding the ZORMOS smart thermos in golden hour light',
    icon: GraduationCap,
    position: 'center 50%',
  },
]

export const SPECS = [
  { label: 'Product', value: 'ZORMOS Smart Thermos' },
  { label: 'Brand', value: 'Zomato' },
  { label: 'Cold Retention', value: 'Up to 24 Hours' },
  { label: 'Hot Retention', value: 'Up to 12 Hours' },
  { label: 'Display', value: 'Integrated Digital Temperature Display' },
  { label: 'Additional Feature', value: 'Built-in Power Bank' },
  { label: 'Design', value: 'Premium Insulated Thermos Flask' },
]

export const FAQS = [
  {
    question: 'What is ZORMOS?',
    answer:
      'ZORMOS is a smart, temperature-controlled thermos flask by Zomato. It pairs premium insulated design with a built-in digital temperature display and an integrated power bank, so your drink stays exactly the way you like it — wherever the day takes you.',
  },
  {
    question: 'How long does it keep beverages hot?',
    answer:
      'ZORMOS keeps your favourite hot beverages hot for up to 12 hours, so your morning coffee stays enjoyable well into the afternoon.',
  },
  {
    question: 'How long does it keep beverages cold?',
    answer:
      'ZORMOS keeps cold drinks refreshingly chilled for up to 24 hours — from your first sip at the gym to your last at the end of a long day.',
  },
  {
    question: 'How does the digital temperature display work?',
    answer:
      'The integrated digital display reads the temperature of your drink and shows it clearly on the bottle. You know exactly when your beverage is ready to sip — no guessing and no burnt tongues.',
  },
  {
    question: 'Does it have a built-in power bank?',
    answer:
      'Yes. ZORMOS includes a built-in power bank for emergency charging on the go, so your essentials stay powered while you are out and about.',
  },
  {
    question: 'Is ZORMOS suitable for travelling?',
    answer:
      'Absolutely. Its sleek insulated body, 24-hour cold retention, 12-hour hot retention and built-in power bank make ZORMOS an ideal companion for commutes, flights, road trips and long workdays.',
  },
  {
    question: 'How can I purchase ZORMOS?',
    answer:
      'Choose your quantity and use Add to Cart or Buy Now on this page. You can then continue to checkout to reserve your ZORMOS for launch — launch pricing and delivery details will be confirmed before your order is fulfilled.',
  },
]

export const FOOTER_LINKS = {
  explore: [
    { label: 'About ZORMOS', href: '#overview' },
    { label: 'Product Features', href: '#features' },
    { label: '360° Product Tour', href: '#explore' },
    { label: 'Made for Every Moment', href: '#moments' },
  ],
  support: [
    { label: 'Specifications', href: '#specs' },
    { label: 'Buy ZORMOS', href: '#buy' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact Us', href: 'mailto:hello@zormos.in' },
  ],
}
