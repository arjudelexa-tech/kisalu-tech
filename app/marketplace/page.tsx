'use client';

import * as React from 'react';
import { useSearchParams } from 'next/navigation';
import { PackageSearch, ChevronLeft, ChevronRight } from 'lucide-react';

import { Navbar } from '@/components/site/navbar';
import { Footer } from '@/components/site/footer';
import { MarketplaceHeader } from '@/components/marketplace/marketplace-header';
import { ProductCard } from '@/components/marketplace/product-card';
import { ProductGridSkeleton } from '@/components/marketplace/product-card-skeleton';
import { EmptyState } from '@/components/marketplace/empty-state';
import {
  ProductFilters,
  ActiveFilterChips,
  type FilterState,
} from '@/components/marketplace/product-filters';
import { useMarketplace } from '@/components/providers/marketplace-provider';
import { applyFilters, uniqueLocations } from '@/lib/marketplace-utils';
import { cn } from '@/lib/utils';

const PAGE_SIZE = 9;

const SORT_OPTIONS = [
  { value: 'recent', label: 'Recently added' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most viewed' },
  { value: 'rating', label: 'Top rated' },
];

export default function MarketplacePage() {
  const { products } = useMarketplace();
  const searchParams = useSearchParams();

  const [search, setSearch] = React.useState('');
  const [filters, setFilters] = React.useState<FilterState>({});
  const [sort, setSort] = React.useState<string>('recent');
  const [page, setPage] = React.useState(1);
  const [loading, setLoading] = React.useState(true);
  const [showFilters, setShowFilters] = React.useState(false);

  // Read category from URL on mount
  React.useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) {
      setFilters((f) => ({ ...f, category: cat }));
    }
  }, [searchParams]);

  // Simulate loading for skeleton demo
  React.useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(t);
  }, [search, filters, sort]);

  // Reset to page 1 when filters change
  React.useEffect(() => {
    setPage(1);
  }, [search, filters, sort]);

  const locations = React.useMemo(
    () => uniqueLocations(products),
    [products]
  );

  const filtered = React.useMemo(
    () =>
      applyFilters(products, {
        ...filters,
        search,
        sort,
        status: 'published',
      } as any),
    [products, filters, search, sort]
  );

  const published = filtered.filter((p) => p.status === 'published');
  const totalPages = Math.max(1, Math.ceil(published.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = published.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const resetFilters = () => {
    setFilters({});
    setSearch('');
    setSort('recent');
  };

  const removeFilter = (key: keyof FilterState) => {
    setFilters((f) => {
      const next = { ...f };
      delete next[key];
      return next;
    });
  };

  return (
    <>
      <Navbar />
      <main className="pt-16 md:pt-20">
        <div className="container-max section-pad py-10">
          <MarketplaceHeader
            search={search}
            onSearch={setSearch}
            onToggleFilters={() => setShowFilters((s) => !s)}
            resultCount={published.length}
          />

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Filters sidebar (desktop) */}
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-24 rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
                <ProductFilters
                  filters={filters}
                  onChange={setFilters}
                  locations={locations}
                  onReset={resetFilters}
                />
              </div>
            </aside>

            {/* Results */}
            <div className="lg:col-span-9">
              {/* Toolbar */}
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <ActiveFilterChips filters={filters} onRemove={removeFilter} />
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-muted-foreground">
                    Sort by
                  </label>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="h-9 rounded-lg border border-border bg-card px-3 text-sm font-medium text-foreground focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  >
                    {SORT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {loading ? (
                <ProductGridSkeleton count={9} />
              ) : pageItems.length === 0 ? (
                <EmptyState
                  icon={PackageSearch}
                  title="No products found"
                  description="Try adjusting your search or filters to find what you're looking for."
                  action={
                    <button
                      onClick={resetFilters}
                      className="rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                    >
                      Clear all filters
                    </button>
                  }
                />
              ) : (
                <>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {pageItems.map((p, i) => (
                      <ProductCard key={p.id} product={p} index={i} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-10 flex items-center justify-center gap-2">
                      <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={safePage === 1}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors',
                          safePage === 1
                            ? 'cursor-not-allowed opacity-40'
                            : 'hover:border-brand-300 hover:bg-brand-50'
                        )}
                        aria-label="Previous page"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      {Array.from({ length: totalPages }).map((_, i) => {
                        const n = i + 1;
                        const active = n === safePage;
                        return (
                          <button
                            key={n}
                            onClick={() => setPage(n)}
                            className={cn(
                              'flex h-10 min-w-10 items-center justify-center rounded-full px-3 text-sm font-semibold transition-colors',
                              active
                                ? 'bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow'
                                : 'border border-border bg-card text-foreground hover:border-brand-300 hover:bg-brand-50'
                            )}
                          >
                            {n}
                          </button>
                        );
                      })}
                      <button
                        onClick={() =>
                          setPage((p) => Math.min(totalPages, p + 1))
                        }
                        disabled={safePage === totalPages}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card transition-colors',
                          safePage === totalPages
                            ? 'cursor-not-allowed opacity-40'
                            : 'hover:border-brand-300 hover:bg-brand-50'
                        )}
                        aria-label="Next page"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile filter drawer */}
      {showFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowFilters(false)}
          />
          <div className="absolute inset-y-0 right-0 w-[88%] max-w-md overflow-y-auto bg-background p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="text-muted-foreground hover:text-foreground"
                aria-label="Close filters"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
            <ProductFilters
              filters={filters}
              onChange={setFilters}
              locations={locations}
              onReset={resetFilters}
            />
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
