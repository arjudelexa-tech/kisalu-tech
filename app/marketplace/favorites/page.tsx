'use client';

import Link from 'next/link';
import { Heart, ArrowRight } from 'lucide-react';

import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { ProductCard } from '@/components/marketplace/product-card';
import { EmptyState } from '@/components/marketplace/empty-state';
import { Button } from '@/components/ui/button';
import { useMarketplace } from '@/components/providers/marketplace-provider';

export default function FavoritesPage() {
  const { products, favorites } = useMarketplace();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <div className="container-max section-pad py-10">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-600">
              <Heart className="h-3.5 w-3.5" />
              Saved items
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Your favorite products
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              {favProducts.length > 0
                ? `${favProducts.length} saved ${favProducts.length === 1 ? 'product' : 'products'}`
                : 'Bookmark products to revisit them here anytime.'}
            </p>
          </div>

          {favProducts.length === 0 ? (
            <EmptyState
              icon={Heart}
              title="No favorites yet"
              description="Tap the heart icon on any product to save it here for later."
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
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {favProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
