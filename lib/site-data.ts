import {
  Sprout,
  Leaf,
  Factory,
  Truck,
  Handshake,
  ShoppingBasket,
  Users,
  Package,
  ArrowLeftRight,
  Building2,
  type LucideIcon,
} from 'lucide-react';

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Categories', href: '/#categories' },
  { label: 'For Business', href: '/#business' },
  { label: 'Stories', href: '/#testimonials' },
  { label: 'FAQ', href: '/#faq' },
];

export type Stat = {
  label: string;
  value: number;
  suffix: string;
  icon: LucideIcon;
  description: string;
};

export const stats: Stat[] = [
  {
    label: 'Farmers',
    value: 48000,
    suffix: '+',
    icon: Users,
    description: 'Smallholders and commercial farms onboarded',
  },
  {
    label: 'Products',
    value: 12500,
    suffix: '+',
    icon: Package,
    description: 'Live listings across grains, produce and inputs',
  },
  {
    label: 'Transactions',
    value: 320000,
    suffix: '+',
    icon: ArrowLeftRight,
    description: 'Trades settled through the platform',
  },
  {
    label: 'Partners',
    value: 1200,
    suffix: '+',
    icon: Building2,
    description: 'Cooperatives, NGOs and institutions',
  },
];

export type Category = {
  name: string;
  description: string;
  icon: LucideIcon;
  count: string;
  accent: string;
  image: string;
};

export const categories: Category[] = [
  {
    name: 'Farmers',
    description:
      'Smallholders and commercial producers listing harvests and building a verified seller reputation.',
    icon: Sprout,
    count: '48,000+ verified',
    accent: 'from-brand-500 to-brand-700',
    image:
      'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Seeds',
    description:
      'Certified seed suppliers offering improved varieties with full traceability and germination guarantees.',
    icon: Leaf,
    count: '1,800+ suppliers',
    accent: 'from-emerald-500 to-brand-600',
    image:
      'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Transformers',
    description:
      'Food processors and aggregators sourcing raw produce and turning it into shelf-ready goods.',
    icon: Factory,
    count: '950+ processors',
    accent: 'from-gold-500 to-gold-700',
    image:
      'https://images.pexels.com/photos/2058120/pexels-photo-2058120.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Transporters',
    description:
      'Logistics partners moving produce cold-chain or bulk from farm gate to market and port.',
    icon: Truck,
    count: '2,400+ fleets',
    accent: 'from-sky-500 to-brand-600',
    image:
      'https://images.pexels.com/photos/2615066/pexels-photo-2615066.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Agricultural Services',
    description:
      'Agronomists, soil testing, mechanisation, finance and insurance — everything around the crop.',
    icon: Handshake,
    count: '760+ providers',
    accent: 'from-brand-400 to-emerald-600',
    image:
      'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
  {
    name: 'Buyers',
    description:
      'Wholesalers, retailers, restaurants and exporters sourcing quality produce at reliable volumes.',
    icon: ShoppingBasket,
    count: '6,200+ buyers',
    accent: 'from-gold-400 to-brand-600',
    image:
      'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg?auto=compress&cs=tinysrgb&w=900',
  },
];

export type Testimonial = {
  name: string;
  role: string;
  location: string;
  quote: string;
  avatar: string;
  rating: number;
};

export const testimonials: Testimonial[] = [
  {
    name: 'Amara Diallo',
    role: 'Cassava cooperative lead',
    location: 'Kano, Nigeria',
    quote:
      "We used to lose a third of every harvest to middlemen. With Kisalu'Tech our members now sell directly to processors at fair prices — income is up 38% this season.",
    avatar:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    name: 'Kwame Mensah',
    role: 'Export buyer · fresh produce',
    location: 'Accra, Ghana',
    quote:
      "Traceability was our biggest blocker for EU buyers. Kisalu'Tech gives us farm-to-port records on every shipment. We've onboarded 14 new farms in two months.",
    avatar:
      'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    name: 'Fatuma Okello',
    role: 'Seed supplier',
    location: 'Eldoret, Kenya',
    quote:
      "I reach farmers across three countries from one dashboard. Orders, payments and germination reports all in one place — this used to take a dozen phone calls.",
    avatar:
      'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    name: 'Thabo Nkosi',
    role: 'Logistics partner',
    location: 'Johannesburg, South Africa',
    quote:
      "The route-matching fills my trucks on return legs. Empty miles are down 22% and my drivers know exactly where to be and when.",
    avatar:
      'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    name: 'Mwende Wanjiru',
    role: 'Food processor · grains',
    location: 'Nakuru, Kenya',
    quote:
      "Sourcing used to be a gamble on quality. Now I see verified harvest data before I commit, and payments release only when the grade checks out.",
    avatar:
      'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
  {
    name: 'Ibrahim Touré',
    role: 'Agronomy consultant',
    location: 'Bamako, Mali',
    quote:
      "I advise 200 farms from my phone. Soil-test results, planting calendars and market prices reach every farmer in minutes. It feels like the cooperative finally has a backbone.",
    avatar:
      'https://images.pexels.com/photos/3751797/pexels-photo-3751797.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    rating: 5,
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'Who can join the Kisalu\u2019Tech platform?',
    answer:
      'Anyone in the agricultural value chain — farmers, seed and input suppliers, processors, transporters, wholesalers, retailers, restaurants, exporters, cooperatives, NGOs, consultants, investors and government institutions. You create a profile, get verified, and start transacting.',
  },
  {
    question: 'How does verification work?',
    answer:
      'Every member submits identity and business documents through our secure onboarding flow. Cooperatives and institutions receive an additional organisational verification badge so buyers can trust who they are dealing with.',
  },
  {
    question: 'Is there a cost to use the platform?',
    answer:
      'Creating a profile and browsing the marketplace is free. We charge a small success fee on completed transactions and offer premium tools for cooperatives, exporters and large buyers. Full pricing is published transparently on the pricing page.',
  },
  {
    question: 'How are payments protected?',
    answer:
      'Payments are held in escrow and released only when both parties confirm the grade, quantity and delivery match the order. This protects farmers from non-payment and buyers from shortfalls.',
  },
  {
    question: 'Which countries does Kisalu\u2019Tech operate in?',
    answer:
      'We are live across West, East and Southern Africa and onboarding new regions every quarter. If your country is not yet listed, join the waitlist and we will notify you the moment it opens.',
  },
  {
    question: 'Can my cooperative or NGO get a dedicated workspace?',
    answer:
      'Yes. Cooperatives, NGOs and institutions get a dedicated workspace with member directories, bulk listings, reporting and role-based access for staff. Contact our partnerships team to set it up.',
  },
];

export type Partner = { name: string; logo: string };

export const partners: Partner[] = [
  { name: 'AgroCoop West Africa', logo: 'AC' },
  { name: 'GreenFields Export', logo: 'GF' },
  { name: 'Sahel Seeds', logo: 'SS' },
  { name: 'Highland Logistics', logo: 'HL' },
  { name: 'Nile Processors', logo: 'NP' },
  { name: 'Savanna Finance', logo: 'SF' },
];
