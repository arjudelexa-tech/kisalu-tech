'use client';

import * as React from 'react';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_UNITS,
} from '@/lib/marketplace-types';
import type { ProductFilters } from '@/lib/marketplace-types';

export type FilterState = Omit<ProductFilters, 'page' | 'pageSize' | 'sort'>;

export function ProductFilters({
  filters,
  onChange,
  locations,
  onReset,
  className,
}: {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  locations: { countries: string[]; regions: string[]; cities: string[] };
  onReset: () => void;
  className?: string;
}) {
  const update = (patch: Partial<FilterState>) =>
    onChange({ ...filters, ...patch });

  const subcategories = filters.category && filters.category !== 'all'
    ? PRODUCT_CATEGORIES.find((c) => c.value === filters.category)
        ?.subcategories ?? []
    : [];

  return (
    <div className={cn('space-y-5', className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-brand-600" />
          <h3 className="font-display text-sm font-bold text-foreground">
            Filters
          </h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Category
        </Label>
        <Select
          value={filters.category ?? 'all'}
          onValueChange={(v) =>
            update({ category: v === 'all' ? undefined : v, subcategory: undefined })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="All categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All categories</SelectItem>
            {PRODUCT_CATEGORIES.map((c) => (
              <SelectItem key={c.value} value={c.value}>
                {c.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Subcategory */}
      {subcategories.length > 0 && (
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Subcategory
          </Label>
          <Select
            value={filters.subcategory ?? 'all'}
            onValueChange={(v) =>
              update({ subcategory: v === 'all' ? undefined : v })
            }
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All subcategories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All subcategories</SelectItem>
              {subcategories.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Location */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Country
        </Label>
        <Select
          value={filters.country ?? 'all'}
          onValueChange={(v) =>
            update({ country: v === 'all' ? undefined : v })
          }
        >
          <SelectTrigger className="h-9">
            <SelectValue placeholder="All countries" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All countries</SelectItem>
            {locations.countries.map((c) => (
              <SelectItem key={c} value={c}>
                {c}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Region
          </Label>
          <Select
            value={filters.region ?? 'all'}
            onValueChange={(v) =>
              update({ region: v === 'all' ? undefined : v })
            }
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All regions</SelectItem>
              {locations.regions.map((r) => (
                <SelectItem key={r} value={r}>
                  {r}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            City
          </Label>
          <Select
            value={filters.city ?? 'all'}
            onValueChange={(v) =>
              update({ city: v === 'all' ? undefined : v })
            }
          >
            <SelectTrigger className="h-9">
              <SelectValue placeholder="All" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All cities</SelectItem>
              {locations.cities.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Price range */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Price range
        </Label>
        <div className="flex items-center gap-2">
          <Input
            type="number"
            inputMode="numeric"
            placeholder="Min"
            className="h-9"
            value={filters.priceMin ?? ''}
            onChange={(e) =>
              update({
                priceMin: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
          <span className="text-muted-foreground">—</span>
          <Input
            type="number"
            inputMode="numeric"
            placeholder="Max"
            className="h-9"
            value={filters.priceMax ?? ''}
            onChange={(e) =>
              update({
                priceMax: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
        </div>
      </div>

      {/* Product type */}
      <div className="space-y-2">
        <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Product type
        </Label>
        <div className="grid grid-cols-3 gap-1.5">
          {(['all', 'organic', 'conventional'] as const).map((t) => {
            const active = (filters.productType ?? 'all') === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => update({ productType: t === 'all' ? undefined : t })}
                className={cn(
                  'rounded-lg border px-2 py-1.5 text-xs font-medium capitalize transition-colors',
                  active
                    ? 'border-brand-500 bg-brand-50 text-brand-700'
                    : 'border-border bg-card text-muted-foreground hover:bg-accent'
                )}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-2">
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-card p-3">
          <input
            type="checkbox"
            checked={!!filters.verifiedOnly}
            onChange={(e) => update({ verifiedOnly: e.target.checked })}
            className="h-4 w-4 rounded border-border text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-medium text-foreground">
            Verified sellers only
          </span>
        </label>
        <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-border bg-card p-3">
          <input
            type="checkbox"
            checked={!!filters.inStockOnly}
            onChange={(e) => update({ inStockOnly: e.target.checked })}
            className="h-4 w-4 rounded border-border text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-medium text-foreground">
            Available stock only
          </span>
        </label>
      </div>
    </div>
  );
}

export function ActiveFilterChips({
  filters,
  onRemove,
}: {
  filters: FilterState;
  onRemove: (key: keyof FilterState) => void;
}) {
  const chips: { key: keyof FilterState; label: string }[] = [];
  if (filters.category)
    chips.push({
      key: 'category',
      label: `Category: ${PRODUCT_CATEGORIES.find((c) => c.value === filters.category)?.label ?? filters.category}`,
    });
  if (filters.subcategory)
    chips.push({ key: 'subcategory', label: `Sub: ${filters.subcategory}` });
  if (filters.country)
    chips.push({ key: 'country', label: `Country: ${filters.country}` });
  if (filters.region)
    chips.push({ key: 'region', label: `Region: ${filters.region}` });
  if (filters.city)
    chips.push({ key: 'city', label: `City: ${filters.city}` });
  if (filters.productType)
    chips.push({ key: 'productType', label: filters.productType });
  if (filters.verifiedOnly)
    chips.push({ key: 'verifiedOnly', label: 'Verified sellers' });
  if (filters.inStockOnly)
    chips.push({ key: 'inStockOnly', label: 'In stock' });
  if (typeof filters.priceMin === 'number')
    chips.push({ key: 'priceMin', label: `Min ${filters.priceMin}` });
  if (typeof filters.priceMax === 'number')
    chips.push({ key: 'priceMax', label: `Max ${filters.priceMax}` });

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button
          key={c.key}
          onClick={() => onRemove(c.key)}
          className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-brand-300 hover:bg-brand-50"
        >
          {c.label}
          <X className="h-3 w-3 text-muted-foreground transition-colors group-hover:text-brand-700" />
        </button>
      ))}
    </div>
  );
}
