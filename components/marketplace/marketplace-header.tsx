'use client';

import * as React from 'react';
import Link from 'next/link';
import { Search, SlidersHorizontal, X } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PRODUCT_CATEGORIES } from '@/lib/marketplace-types';

export function MarketplaceHeader({
  search,
  onSearch,
  onToggleFilters,
  resultCount,
}: {
  search: string;
  onSearch: (v: string) => void;
  onToggleFilters: () => void;
  resultCount: number;
}) {
  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Marketplace
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
          Browse, search and connect with verified sellers across Africa&apos;s
          agricultural value chain.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search products, sellers, categories..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            className="h-11 rounded-full pl-10 pr-10"
          />
          {search && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <Button
          variant="outline"
          onClick={onToggleFilters}
          className="h-11 shrink-0 rounded-full lg:hidden"
        >
          <SlidersHorizontal className="mr-2 h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Category strip */}
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {PRODUCT_CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.value}
              href={`/marketplace?category=${c.value}`}
              className={cn(
                'group flex shrink-0 items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground/80 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700'
              )}
            >
              <span
                className={cn(
                  'flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br text-white',
                  c.accent
                )}
              >
                <Icon className="h-3.5 w-3.5" />
              </span>
              {c.label}
            </Link>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{resultCount}</span>{' '}
        {resultCount === 1 ? 'product' : 'products'} available
      </p>
    </div>
  );
}
