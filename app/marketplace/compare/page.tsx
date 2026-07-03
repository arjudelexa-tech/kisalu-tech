'use client';

import Link from 'next/link';
import { GitCompare, X, ArrowRight, Check, Minus } from 'lucide-react';

import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { EmptyState } from '@/components/marketplace/empty-state';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useMarketplace } from '@/components/providers/marketplace-provider';
import { getCategory } from '@/lib/marketplace-types';
import { formatPrice, stockLabel, formatDate } from '@/lib/marketplace-utils';
import { cn } from '@/lib/utils';

const ROWS: { key: string; label: string }[] = [
  { key: 'price', label: 'Price' },
  { key: 'unit', label: 'Unit' },
  { key: 'category', label: 'Category' },
  { key: 'subcategory', label: 'Subcategory' },
  { key: 'quantity_available', label: 'Available' },
  { key: 'min_order_quantity', label: 'Min. order' },
  { key: 'product_type', label: 'Type' },
  { key: 'stock_status', label: 'Stock' },
  { key: 'location', label: 'Location' },
  { key: 'harvest_date', label: 'Harvest' },
  { key: 'expiration_date', label: 'Expiration' },
  { key: 'seller', label: 'Seller' },
  { key: 'rating', label: 'Seller rating' },
  { key: 'verified', label: 'Verified' },
  { key: 'views', label: 'Views' },
  { key: 'favorites', label: 'Favorites' },
];

export default function ComparePage() {
  const { products, compare, toggleCompare, clearCompare } = useMarketplace();
  const items = products.filter((p) => compare.includes(p.id));

  function getValue(p: (typeof items)[number], key: string) {
    switch (key) {
      case 'price':
        return formatPrice(p.price, p.currency);
      case 'unit':
        return p.unit;
      case 'category':
        return getCategory(p.category).label;
      case 'subcategory':
        return p.subcategory;
      case 'quantity_available':
        return `${p.quantity_available} ${p.unit}`;
      case 'min_order_quantity':
        return `${p.min_order_quantity} ${p.unit}`;
      case 'product_type':
        return p.product_type === 'organic' ? 'Organic' : 'Conventional';
      case 'stock_status':
        return stockLabel(p.stock_status).label;
      case 'location':
        return `${p.location.city}, ${p.location.country}`;
      case 'harvest_date':
        return formatDate(p.harvest_date);
      case 'expiration_date':
        return formatDate(p.expiration_date);
      case 'seller':
        return p.seller.company_name;
      case 'rating':
        return `${p.seller.rating.toFixed(1)} (${p.seller.review_count})`;
      case 'verified':
        return p.seller.is_verified ? 'Yes' : 'No';
      case 'views':
        return String(p.views);
      case 'favorites':
        return String(p.favorites);
      default:
        return '—';
    }
  }

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <div className="container-max section-pad py-10">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
                <GitCompare className="h-3.5 w-3.5" />
                Comparison
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                Compare products
              </h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Compare up to 4 products side by side. {items.length} selected.
              </p>
            </div>
            {items.length > 0 && (
              <Button variant="outline" onClick={clearCompare}>
                <X className="mr-2 h-4 w-4" />
                Clear all
              </Button>
            )}
          </div>

          {items.length === 0 ? (
            <EmptyState
              icon={GitCompare}
              title="Nothing to compare yet"
              description="Add products to your comparison list using the compare icon on any product card."
              action={
                <Button asChild className="group bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800">
                  <Link href="/marketplace">
                    Browse marketplace
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              }
            />
          ) : (
            <div className="overflow-x-auto rounded-3xl border border-border/60 bg-card shadow-soft">
              <table className="w-full min-w-[640px] border-collapse">
                {/* Header row with product cards */}
                <thead>
                  <tr>
                    <th className="w-40 border-b border-border/60 bg-secondary/30 p-4 text-left align-top">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Product
                      </span>
                    </th>
                    {items.map((p) => {
                      const category = getCategory(p.category);
                      return (
                        <th
                          key={p.id}
                          className="border-b border-l border-border/60 p-4 text-left align-top"
                        >
                          <div className="space-y-3">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                              <img
                                src={p.images[0]}
                                alt={p.title}
                                className="h-full w-full object-cover"
                              />
                              <button
                                onClick={() => toggleCompare(p.id)}
                                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-colors hover:bg-rose-50 hover:text-rose-600"
                                aria-label="Remove from compare"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <Link
                              href={`/marketplace/${p.id}`}
                              className="block font-display text-sm font-bold leading-snug text-foreground transition-colors hover:text-brand-700"
                            >
                              {p.title}
                            </Link>
                            <Badge variant="outline" className="gap-1">
                              {(() => {
                                const Icon = category.icon;
                                return <Icon className="h-3 w-3" />;
                              })()}
                              {category.label}
                            </Badge>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody>
                  {ROWS.map((row, ri) => (
                    <tr
                      key={row.key}
                      className={cn(ri % 2 === 1 && 'bg-secondary/20')}
                    >
                      <td className="border-b border-border/60 p-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        {row.label}
                      </td>
                      {items.map((p) => (
                        <td
                          key={p.id}
                          className="border-b border-l border-border/60 p-4 text-sm font-medium text-foreground"
                        >
                          {row.key === 'seller' ? (
                            <div className="flex items-center gap-2">
                              <Avatar className="h-6 w-6">
                                <AvatarImage
                                  src={p.seller.avatar_url}
                                  alt={p.seller.full_name}
                                />
                                <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-[10px] font-bold text-white">
                                  {p.seller.full_name[0]}
                                </AvatarFallback>
                              </Avatar>
                              <span>{getValue(p, row.key)}</span>
                            </div>
                          ) : row.key === 'verified' ? (
                            p.seller.is_verified ? (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                                <Check className="h-4 w-4" />
                              </span>
                            ) : (
                              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-muted-foreground">
                                <Minus className="h-4 w-4" />
                              </span>
                            )
                          ) : row.key === 'product_type' ? (
                            <Badge
                              className={
                                p.product_type === 'organic'
                                  ? 'bg-brand-50 text-brand-700'
                                  : 'bg-secondary text-foreground'
                              }
                            >
                              {getValue(p, row.key)}
                            </Badge>
                          ) : (
                            getValue(p, row.key)
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                  <tr>
                    <td className="p-4" />
                    {items.map((p) => (
                      <td key={p.id} className="border-l border-border/60 p-4">
                        <Button
                          asChild
                          size="sm"
                          className="w-full bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                        >
                          <Link href={`/marketplace/${p.id}`}>View details</Link>
                        </Button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
