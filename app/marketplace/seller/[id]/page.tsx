'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Star,
  ShieldCheck,
  MapPin,
  MessageSquare,
  Globe,
  Phone,
  Calendar,
  Package,
  Eye,
  Heart,
  ShoppingBag,
  TrendingUp,
  Store,
} from 'lucide-react';

import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ProductCard } from '@/components/marketplace/product-card';
import { EmptyState } from '@/components/marketplace/empty-state';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useMarketplace } from '@/components/providers/marketplace-provider';
import { getAccountType } from '@/lib/auth-types';
import { getSellerProducts } from '@/lib/marketplace-data';
import { formatPrice, timeAgo } from '@/lib/marketplace-utils';
import { PackageSearch } from 'lucide-react';

export default function SellerProfilePage() {
  const params = useParams<{ id: string }>();
  const { products } = useMarketplace();

  const sellerProduct = products.find((p) => p.seller.id === params.id);
  if (!sellerProduct) {
    return (
      <>
        <Navbar />
        <main className="pt-16 md:pt-20">
          <div className="container-max section-pad py-20">
            <EmptyState
              icon={PackageSearch}
              title="Seller not found"
              description="This seller profile may have been removed or is no longer active."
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

  const seller = sellerProduct.seller;
  const accountType = getAccountType(seller.account_type);
  const Icon = accountType.icon;
  const sellerProducts = getSellerProducts(seller.id, products);
  const totalViews = sellerProducts.reduce((s, p) => s + p.views, 0);
  const totalFavorites = sellerProducts.reduce((s, p) => s + p.favorites, 0);
  const totalOrders = sellerProducts.reduce((s, p) => s + p.orders, 0);
  const categories = Array.from(
    new Set(sellerProducts.map((p) => p.category))
  );

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        {/* Cover */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-brand-700 to-brand-900 sm:h-64">
          <div className="absolute inset-0 bg-mesh-green opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>

        <div className="container-max section-pad">
          {/* Breadcrumb */}
          <nav className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/marketplace" className="transition-colors hover:text-foreground">
              Marketplace
            </Link>
            <span>/</span>
            <span className="truncate font-medium text-foreground">
              {seller.company_name}
            </span>
          </nav>

          <Link
            href="/marketplace"
            className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to marketplace
          </Link>

          {/* Profile header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="overflow-hidden">
              <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-start">
                {/* Avatar */}
                <div className="flex flex-col items-center gap-3 sm:items-start">
                  <Avatar className="h-24 w-24 ring-4 ring-card shadow-soft">
                    <AvatarImage src={seller.avatar_url} alt={seller.full_name} />
                    <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-bold text-white">
                      {seller.full_name[0]}
                    </AvatarFallback>
                  </Avatar>
                  {seller.is_verified && (
                    <Badge className="gap-1 bg-brand-50 text-brand-700">
                      <ShieldCheck className="h-3 w-3" />
                      Verified
                    </Badge>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                        {seller.company_name}
                      </h1>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Icon className="h-4 w-4" />
                        {accountType.label}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                      >
                        <MessageSquare className="mr-2 h-4 w-4" />
                        Contact
                      </Button>
                      <Button variant="outline">
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </Button>
                    </div>
                  </div>

                  {/* Rating + location */}
                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
                      <span className="font-semibold text-foreground">
                        {seller.rating.toFixed(1)}
                      </span>
                      <span className="text-muted-foreground">
                        ({seller.review_count} reviews)
                      </span>
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {seller.city}, {seller.country}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {seller.years_active} years active
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <TrendingUp className="h-4 w-4" />
                      {seller.response_rate}% response rate
                    </span>
                  </div>

                  {/* Category badges */}
                  {categories.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {categories.map((cat) => (
                        <Badge key={cat} variant="outline" className="gap-1">
                          <Package className="h-3 w-3" />
                          {cat.replace(/_/g, ' ')}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Stats bar */}
              <div className="grid grid-cols-2 gap-px border-t border-border/60 bg-border/60 sm:grid-cols-4">
                <StatBlock
                  icon={Package}
                  value={String(sellerProducts.length)}
                  label="Products"
                />
                <StatBlock
                  icon={Eye}
                  value={totalViews.toLocaleString()}
                  label="Total views"
                />
                <StatBlock
                  icon={Heart}
                  value={String(totalFavorites)}
                  label="Favorites"
                />
                <StatBlock
                  icon={ShoppingBag}
                  value={String(totalOrders)}
                  label="Orders"
                />
              </div>
            </Card>
          </motion.div>

          {/* Products grid */}
          <div className="mt-10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold tracking-tight text-foreground">
                Products by {seller.company_name}
              </h2>
              <span className="text-sm text-muted-foreground">
                {sellerProducts.length} {sellerProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            {sellerProducts.length === 0 ? (
              <EmptyState
                icon={Store}
                title="No published products"
                description="This seller hasn't published any products yet."
              />
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sellerProducts.map((p, i) => (
                  <ProductCard key={p.id} product={p} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function StatBlock({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-center gap-3 bg-card p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="font-display text-lg font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}
