import {
  Carrot,
  Apple,
  Wheat,
  Crop,
  Bean,
  Sprout,
  FlaskConical,
  Tractor,
  Bone,
  Package,
  Handshake,
  type LucideIcon,
} from 'lucide-react';

export const PRODUCT_CATEGORIES = [
  {
    value: 'fresh_vegetables',
    label: 'Fresh Vegetables',
    icon: Carrot,
    accent: 'from-brand-500 to-emerald-600',
    subcategories: [
      'Leafy greens',
      'Root vegetables',
      'Tomatoes',
      'Peppers',
      'Onions & garlic',
      'Cruciferous',
    ],
  },
  {
    value: 'fruits',
    label: 'Fruits',
    icon: Apple,
    accent: 'from-rose-500 to-brand-600',
    subcategories: [
      'Tropical',
      'Citrus',
      'Berries',
      'Melons',
      'Bananas & plantains',
      'Mangoes',
    ],
  },
  {
    value: 'cereals',
    label: 'Cereals',
    icon: Wheat,
    accent: 'from-gold-500 to-gold-700',
    subcategories: ['Maize', 'Rice', 'Sorghum', 'Millet', 'Wheat', 'Barley'],
  },
  {
    value: 'tubers',
    label: 'Tubers',
    icon: Crop,
    accent: 'from-amber-500 to-brand-600',
    subcategories: ['Cassava', 'Yam', 'Sweet potato', 'Cocoyam'],
  },
  {
    value: 'legumes',
    label: 'Legumes',
    icon: Bean,
    accent: 'from-emerald-500 to-brand-700',
    subcategories: ['Beans', 'Cowpeas', 'Groundnuts', 'Soybeans', 'Lentils'],
  },
  {
    value: 'seeds',
    label: 'Seeds',
    icon: Sprout,
    accent: 'from-brand-400 to-emerald-600',
    subcategories: [
      'Improved seed',
      'Certified seed',
      'Hybrid seed',
      'Open-pollinated',
    ],
  },
  {
    value: 'fertilizers',
    label: 'Fertilizers',
    icon: FlaskConical,
    accent: 'from-sky-500 to-brand-600',
    subcategories: ['Organic', 'NPK', 'Urea', 'Compost', 'Liquid foliar'],
  },
  {
    value: 'equipment',
    label: 'Agricultural Equipment',
    icon: Tractor,
    accent: 'from-slate-500 to-brand-700',
    subcategories: [
      'Tractors',
      'Hand tools',
      'Irrigation',
      'Processing machinery',
      'Storage',
    ],
  },
  {
    value: 'livestock_feed',
    label: 'Livestock Feed',
    icon: Bone,
    accent: 'from-amber-600 to-brand-700',
    subcategories: ['Poultry feed', 'Cattle feed', 'Fish feed', 'Goat feed'],
  },
  {
    value: 'processing_products',
    label: 'Food Processing Products',
    icon: Package,
    accent: 'from-gold-400 to-brand-600',
    subcategories: ['Flour', 'Oil', 'Dried produce', 'Juice', 'Paste'],
  },
  {
    value: 'services',
    label: 'Agricultural Services',
    icon: Handshake,
    accent: 'from-brand-400 to-emerald-600',
    subcategories: [
      'Agronomy',
      'Soil testing',
      'Mechanisation',
      'Logistics',
      'Consulting',
    ],
  },
] as const;

export type CategoryValue = (typeof PRODUCT_CATEGORIES)[number]['value'];

export const CATEGORY_VALUES = PRODUCT_CATEGORIES.map((c) => c.value);

export function getCategory(value: string) {
  return (
    PRODUCT_CATEGORIES.find((c) => c.value === value) ?? PRODUCT_CATEGORIES[0]
  );
}

export function getSubcategories(category: string): string[] {
  return getCategory(category).subcategories as readonly string[] as string[];
}

export const PRODUCT_UNITS = [
  'kg',
  'bag (50kg)',
  'bag (100kg)',
  'ton',
  'piece',
  'crate',
  'litre',
  'dozen',
  'box',
  'pallet',
] as const;

export type ProductUnit = (typeof PRODUCT_UNITS)[number];

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock';

export type ProductType = 'organic' | 'conventional';

export type ProductStatus = 'draft' | 'published' | 'archived';

export type Seller = {
  id: string;
  full_name: string;
  company_name: string;
  avatar_url: string;
  account_type: string;
  country: string;
  city: string;
  is_verified: boolean;
  rating: number;
  review_count: number;
  years_active: number;
  response_rate: number;
};

export type Product = {
  id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  price: number;
  currency: string;
  unit: string;
  quantity_available: number;
  min_order_quantity: number;
  images: string[];
  videos: string[];
  seller: Seller;
  location: { country: string; region: string; city: string };
  harvest_date: string | null;
  expiration_date: string | null;
  product_type: ProductType;
  stock_status: StockStatus;
  status: ProductStatus;
  views: number;
  favorites: number;
  orders: number;
  created_at: string;
  updated_at: string;
};

export type ProductInput = Omit<
  Product,
  | 'id'
  | 'seller'
  | 'views'
  | 'favorites'
  | 'orders'
  | 'created_at'
  | 'updated_at'
  | 'stock_status'
>;

export type ProductFilters = {
  search?: string;
  category?: string;
  subcategory?: string;
  country?: string;
  region?: string;
  city?: string;
  priceMin?: number;
  priceMax?: number;
  productType?: ProductType | 'all';
  verifiedOnly?: boolean;
  inStockOnly?: boolean;
  sort?: 'recent' | 'price_asc' | 'price_desc' | 'popular' | 'rating';
  page?: number;
  pageSize?: number;
};

export type ProductStats = {
  total: number;
  published: number;
  drafts: number;
  total_views: number;
  total_favorites: number;
  total_orders: number;
};
