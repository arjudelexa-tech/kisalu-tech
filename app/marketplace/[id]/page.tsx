'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Heart,
  GitCompare,
  MapPin,
  Star,
  ShieldCheck,
  Leaf,
  Calendar,
  Package,
  Eye,
  Minus,
  Plus,
  MessageSquare,
  Truck,
} from 'lucide-react';

import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ProductGallery } from '@/components/marketplace/product-gallery';
import { SellerPreview } from '@/components/marketplace/seller-preview';
import { ProductCard } from '@/components/marketplace/product-card';
import { EmptyState } from '@/components/marketplace/empty-state';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { useMarketplace } from '@/components/providers/marketplace-provider';
import { getCategory } from '@/lib/marketplace-types';
import { formatPrice, stockLabel, formatDate } from '@/lib/marketplace-utils';
import { getRelatedProducts } from '@/lib/marketplace-data';
import { cn } from '@/lib/utils';
import { PackageSearch } from 'lucide-react';

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const { products, isFavorite, toggleFavorite, isInCompare, toggleCompare } =
    useMarketplace();

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <>
        <Navbar />
        <main className="pt-16 md:pt-20">
          <div className="container-max section-pad py-20">
            <EmptyState
              icon={PackageSearch}
              title="Product not found"
              description="This listing may have been removed or is no longer available."
              action={
                <Button asChild className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow">
                  <Link href="/marketplace">Back to marketplace</Link>
                </Button>
              }
            />
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const category = getCategory(product.category);
  const stock = stockLabel(product.stock_status);
  const fav = isFavorite(product.id);
  const inCompare = isInCompare(product.id);
  const related = getRelatedProducts(product, products, 4);

  const [qty, setQty] = React.useState(product.min_order_quantity);
  const inc = () => setQty((q) => q + 1);
  const dec = () =>
    setQty((q) => Math.max(product.min_order_quantity, q - 1));

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <div className="container-max section-pad py-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/marketplace" className="transition-colors hover:text-foreground">
              Marketplace
            </Link>
            <span>/</span>
            <Link
              href={`/marketplace?category=${product.category}`}
              className="transition-colors hover:text-foreground"
            >
              {category.label}
            </Link>
            <span>/</span>
            <span className="truncate font-medium text-foreground">
              {product.title}
            </span>
          </nav>

          <Link
            href="/marketplace"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to marketplace
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Gallery */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <ProductGallery
                images={product.images}
                videos={product.videos}
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
                    stock.className
                  )}
                >
                  {stock.label}
                </span>
                {product.product_type === 'organic' && (
                  <Badge className="gap-1 bg-brand-50 text-brand-700">
                    <Leaf className="h-3 w-3" />
                    Organic
                  </Badge>
                )}
                <Badge variant="outline" className="gap-1">
                  {(() => {
                    const Icon = category.icon;
                    return <Icon className="h-3 w-3" />;
                  })()}
                  {category.label}
                </Badge>
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl">
                {product.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                  <span className="font-semibold text-foreground">
                    {product.seller.rating.toFixed(1)}
                  </span>
                  <span className="text-muted-foreground">
                    ({product.seller.review_count} reviews)
                  </span>
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  {product.views} views
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  {product.favorites} favorites
                </span>
              </div>

              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                  {formatPrice(product.price, product.currency)}
                </span>
                <span className="text-sm text-muted-foreground">
                  / {product.unit}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-foreground/80">
                {product.description}
              </p>

              {/* Quantity + actions */}
              <div className="mt-6 rounded-2xl border border-border/60 bg-card p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">
                      Quantity
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Min. order: {product.min_order_quantity} {product.unit}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={dec}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-accent"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      type="number"
                      value={qty}
                      onChange={(e) =>
                        setQty(
                          Math.max(
                            product.min_order_quantity,
                            parseInt(e.target.value) || product.min_order_quantity
                          )
                        )
                      }
                      className="h-9 w-16 rounded-lg border border-border bg-card text-center text-sm font-semibold focus:border-brand-500 focus:outline-none"
                    />
                    <button
                      onClick={inc}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:bg-accent"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="text-sm text-muted-foreground">
                    Total ({product.unit})
                  </span>
                  <span className="font-display text-lg font-bold text-foreground">
                    {formatPrice(product.price * qty, product.currency)}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                  <Button
                    disabled={product.stock_status === 'out_of_stock'}
                    className="group flex-1 bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
                  >
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Negotiate / Order
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleFavorite(product.id)}
                    className={cn(
                      'flex-1',
                      fav && 'border-rose-300 bg-rose-50 text-rose-600'
                    )}
                  >
                    <Heart className={cn('mr-2 h-4 w-4', fav && 'fill-current')} />
                    {fav ? 'Saved' : 'Save'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => toggleCompare(product.id)}
                    className={cn(
                      'flex-1',
                      inCompare && 'border-brand-300 bg-brand-50 text-brand-700'
                    )}
                  >
                    <GitCompare className="mr-2 h-4 w-4" />
                    Compare
                  </Button>
                </div>
              </div>

              {/* Meta */}
              <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                <MetaItem
                  icon={MapPin}
                  label="Location"
                  value={`${product.location.city}, ${product.location.country}`}
                />
                <MetaItem
                  icon={Package}
                  label="Available"
                  value={`${product.quantity_available} ${product.unit}`}
                />
                <MetaItem
                  icon={Calendar}
                  label="Harvest date"
                  value={formatDate(product.harvest_date)}
                />
                <MetaItem
                  icon={Calendar}
                  label="Expiration"
                  value={formatDate(product.expiration_date)}
                />
              </div>
            </motion.div>
          </div>

          {/* Seller + details row */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SellerPreview
                seller={product.seller}
                productCount={products.filter(
                  (p) => p.seller.id === product.seller.id && p.status === 'published'
                ).length}
              />
            </div>
            <div className="lg:col-span-7">
              <Card className="p-6">
                <h2 className="font-display text-lg font-bold text-foreground">
                  Product details
                </h2>
                <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                  <DetailRow label="Category" value={category.label} />
                  <DetailRow label="Subcategory" value={product.subcategory} />
                  <DetailRow label="Unit" value={product.unit} />
                  <DetailRow
                    label="Minimum order"
                    value={`${product.min_order_quantity} ${product.unit}`}
                  />
                  <DetailRow
                    label="Product type"
                    value={
                      product.product_type === 'organic'
                        ? 'Organic'
                        : 'Conventional'
                    }
                  />
                  <DetailRow
                    label="Stock status"
                    value={stock.label}
                  />
                  <DetailRow
                    label="Harvest date"
                    value={formatDate(product.harvest_date)}
                  />
                  <DetailRow
                    label="Expiration date"
                    value={formatDate(product.expiration_date)}
                  />
                </dl>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4">
                  <Truck className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />
                  <div>
                    <p className="text-sm font-semibold text-brand-800">
                      Logistics support available
                    </p>
                    <p className="text-xs text-brand-700/80">
                      Connect with verified transporters on Kisalu&apos;Tech to
                      move this produce from farm gate to your destination.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                Related products
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function MetaItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl border border-border/60 bg-card p-3">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="truncate text-sm font-semibold text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-border/40 py-2">
      <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm font-semibold text-foreground">{value}</dd>
    </div>
  );
}
