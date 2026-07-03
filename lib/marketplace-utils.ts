import type { Product, StockStatus } from '@/lib/marketplace-types';

export function formatPrice(price: number, currency: string): string {
  const symbol: Record<string, string> = {
    NGN: '₦',
    GHS: '₵',
    KES: 'KSh',
    USD: '$',
    ZAR: 'R',
  };
  const sym = symbol[currency] ?? '';
  return `${sym}${price.toLocaleString('en-US')}`;
}

export function stockLabel(status: StockStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case 'in_stock':
      return {
        label: 'In stock',
        className: 'bg-brand-50 text-brand-700',
      };
    case 'low_stock':
      return {
        label: 'Low stock',
        className: 'bg-gold-50 text-gold-700',
      };
    case 'out_of_stock':
      return {
        label: 'Out of stock',
        className: 'bg-destructive/10 text-destructive',
      };
  }
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (24 * 60 * 60 * 1000));
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return `${Math.floor(days / 30)} months ago`;
}

export function formatDate(iso: string | null): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function applyFilters(
  products: Product[],
  filters: {
    search?: string;
    category?: string;
    subcategory?: string;
    country?: string;
    region?: string;
    city?: string;
    priceMin?: number;
    priceMax?: number;
    productType?: string;
    verifiedOnly?: boolean;
    inStockOnly?: boolean;
    sort?: string;
  }
): Product[] {
  let result = [...products];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.seller.company_name.toLowerCase().includes(q)
    );
  }
  if (filters.category && filters.category !== 'all') {
    result = result.filter((p) => p.category === filters.category);
  }
  if (filters.subcategory && filters.subcategory !== 'all') {
    result = result.filter((p) => p.subcategory === filters.subcategory);
  }
  if (filters.country && filters.country !== 'all') {
    result = result.filter((p) => p.location.country === filters.country);
  }
  if (filters.region && filters.region !== 'all') {
    result = result.filter((p) => p.location.region === filters.region);
  }
  if (filters.city && filters.city !== 'all') {
    result = result.filter((p) => p.location.city === filters.city);
  }
  if (typeof filters.priceMin === 'number' && !isNaN(filters.priceMin)) {
    result = result.filter((p) => p.price >= filters.priceMin!);
  }
  if (typeof filters.priceMax === 'number' && !isNaN(filters.priceMax)) {
    result = result.filter((p) => p.price <= filters.priceMax!);
  }
  if (filters.productType && filters.productType !== 'all') {
    result = result.filter((p) => p.product_type === filters.productType);
  }
  if (filters.verifiedOnly) {
    result = result.filter((p) => p.seller.is_verified);
  }
  if (filters.inStockOnly) {
    result = result.filter((p) => p.stock_status !== 'out_of_stock');
  }

  switch (filters.sort) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'popular':
      result.sort((a, b) => b.views - a.views);
      break;
    case 'rating':
      result.sort((a, b) => b.seller.rating - a.seller.rating);
      break;
    case 'recent':
    default:
      result.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
  }

  return result;
}

export function uniqueLocations(products: Product[]) {
  const countries = new Set<string>();
  const regions = new Set<string>();
  const cities = new Set<string>();
  for (const p of products) {
    countries.add(p.location.country);
    regions.add(p.location.region);
    cities.add(p.location.city);
  }
  return {
    countries: Array.from(countries).sort(),
    regions: Array.from(regions).sort(),
    cities: Array.from(cities).sort(),
  };
}
