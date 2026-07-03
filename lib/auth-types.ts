import {
  Sprout,
  Leaf,
  FlaskConical,
  Factory,
  ShoppingBasket,
  Truck,
  Handshake,
  TrendingUp,
  Users,
  Globe2,
  Landmark,
  type LucideIcon,
} from 'lucide-react';

export const ACCOUNT_TYPES = [
  {
    value: 'farmer',
    label: 'Farmer',
    description: 'Smallholder or commercial producer growing crops or livestock.',
    icon: Sprout,
    accent: 'from-brand-500 to-brand-700',
  },
  {
    value: 'seed_supplier',
    label: 'Seed Supplier',
    description: 'Certified supplier of improved and verified seed varieties.',
    icon: Leaf,
    accent: 'from-emerald-500 to-brand-600',
  },
  {
    value: 'input_supplier',
    label: 'Agricultural Input Supplier',
    description: 'Fertiliser, agrochemicals, tools and equipment.',
    icon: FlaskConical,
    accent: 'from-sky-500 to-brand-600',
  },
  {
    value: 'processor',
    label: 'Food Processor',
    description: 'Aggregator or processor turning raw produce into goods.',
    icon: Factory,
    accent: 'from-gold-500 to-gold-700',
  },
  {
    value: 'buyer',
    label: 'Buyer',
    description: 'Wholesaler, retailer, restaurant or exporter sourcing produce.',
    icon: ShoppingBasket,
    accent: 'from-gold-400 to-brand-600',
  },
  {
    value: 'transporter',
    label: 'Transporter',
    description: 'Logistics partner moving produce farm-gate to market.',
    icon: Truck,
    accent: 'from-sky-500 to-brand-700',
  },
  {
    value: 'service_provider',
    label: 'Agricultural Service Provider',
    description: 'Agronomist, soil testing, mechanisation, finance, insurance.',
    icon: Handshake,
    accent: 'from-brand-400 to-emerald-600',
  },
  {
    value: 'investor',
    label: 'Investor',
    description: 'Capital partner funding agricultural ventures.',
    icon: TrendingUp,
    accent: 'from-gold-500 to-brand-600',
  },
  {
    value: 'cooperative',
    label: 'Cooperative',
    description: 'Member-owned producer or marketing cooperative.',
    icon: Users,
    accent: 'from-brand-500 to-emerald-600',
  },
  {
    value: 'ngo',
    label: 'NGO',
    description: 'Non-profit working in agricultural development.',
    icon: Globe2,
    accent: 'from-emerald-500 to-brand-700',
  },
  {
    value: 'government',
    label: 'Government Institution',
    description: 'Public institution, ministry or agency in the sector.',
    icon: Landmark,
    accent: 'from-brand-600 to-brand-800',
  },
] as const;

export type AccountTypeValue = (typeof ACCOUNT_TYPES)[number]['value'];

export const ACCOUNT_TYPE_VALUES = ACCOUNT_TYPES.map((t) => t.value);

export function getAccountType(value: string) {
  return (
    ACCOUNT_TYPES.find((t) => t.value === value) ?? ACCOUNT_TYPES[4] // buyer
  );
}

export const COUNTRIES = [
  'Nigeria',
  'Ghana',
  'Kenya',
  'Ethiopia',
  'South Africa',
  'Tanzania',
  'Uganda',
  'Rwanda',
  'Senegal',
  'Mali',
  'Côte d\u2019Ivoire',
  'Cameroon',
  'Zambia',
  'Zimbabwe',
  'Malawi',
  'Mozambique',
  'Burkina Faso',
  'Niger',
  'Benin',
  'Togo',
  'Sierra Leone',
  'Liberia',
  'Madagascar',
  'Botswana',
  'Namibia',
  'Other',
] as const;

export type SocialLinks = {
  twitter?: string;
  linkedin?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export type Profile = {
  id: string;
  account_type: string;
  full_name: string;
  company_name: string;
  bio: string;
  avatar_url: string;
  cover_url: string;
  country: string;
  region: string;
  city: string;
  gps_lat: number | null;
  gps_lng: number | null;
  phone: string;
  website: string;
  social_links: SocialLinks;
  business_category: string;
  years_experience: number;
  certifications: Certification[];
  products_services: string[];
  gallery: string[];
  is_available: boolean;
  is_verified: boolean;
  onboarding_completed: boolean;
  onboarding_step: number;
  created_at: string;
  updated_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: string;
  read: boolean;
  created_at: string;
};

export type SavedItem = {
  id: string;
  user_id: string;
  item_type: string;
  item_id: string;
  title: string;
  image_url: string;
  meta: Record<string, unknown>;
  created_at: string;
};

export type AdminUser = {
  user_id: string;
  role: string;
  created_at: string;
};
