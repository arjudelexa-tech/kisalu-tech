'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Plus,
  Package,
  Eye,
  Heart,
  ShoppingBag,
  Edit3,
  Trash2,
  Copy,
  MoreVertical,
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  TrendingUp,
  Star,
} from 'lucide-react';

import { useMarketplace } from '@/components/providers/marketplace-provider';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { getCategory } from '@/lib/marketplace-types';
import { formatPrice, stockLabel, timeAgo } from '@/lib/marketplace-utils';
import { computeStats, SAMPLE_DRAFTS } from '@/lib/marketplace-data';
import { cn } from '@/lib/utils';

type Tab = 'published' | 'drafts' | 'all';

export default function ProductsPage() {
  const { products } = useMarketplace();
  const [tab, setTab] = React.useState<Tab>('published');
  const [menuOpen, setMenuOpen] = React.useState<string | null>(null);

  const sellerProducts = products.filter((p) => p.seller.id === 's1');
  const drafts = SAMPLE_DRAFTS.filter((p) => p.seller.id === 's1');
  const allSellerProducts = [...sellerProducts, ...drafts];
  const stats = computeStats(allSellerProducts);

  const displayed =
    tab === 'published'
      ? sellerProducts
      : tab === 'drafts'
        ? drafts
        : allSellerProducts;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            My Products
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage your listings, drafts and performance.
          </p>
        </div>
        <Button
          asChild
          className="group bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
        >
          <Link href="/dashboard/products/new">
            <Plus className="mr-2 h-4 w-4" />
            Add product
          </Link>
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={Package}
          label="Total products"
          value={String(stats.total)}
          accent="from-brand-500 to-brand-700"
        />
        <StatCard
          icon={Eye}
          label="Total views"
          value={stats.total_views.toLocaleString()}
          accent="from-sky-500 to-brand-600"
        />
        <StatCard
          icon={Heart}
          label="Favorites"
          value={String(stats.total_favorites)}
          accent="from-rose-500 to-brand-600"
        />
        <StatCard
          icon={ShoppingBag}
          label="Orders"
          value={String(stats.total_orders)}
          accent="from-gold-500 to-gold-700"
        />
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 rounded-2xl border border-border/60 bg-card p-1">
        <TabButton
          active={tab === 'published'}
          onClick={() => setTab('published')}
          label="Published"
          count={sellerProducts.length}
          icon={CheckCircle2}
        />
        <TabButton
          active={tab === 'drafts'}
          onClick={() => setTab('drafts')}
          label="Drafts"
          count={drafts.length}
          icon={FileText}
        />
        <TabButton
          active={tab === 'all'}
          onClick={() => setTab('all')}
          label="All"
          count={allSellerProducts.length}
          icon={Package}
        />
      </div>

      {/* Product list */}
      {displayed.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Package className="h-7 w-7" />
          </span>
          <h3 className="mt-4 font-display text-lg font-bold text-foreground">
            {tab === 'drafts' ? 'No drafts' : 'No products yet'}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {tab === 'drafts'
              ? 'Start a new listing and save it as a draft.'
              : 'Create your first product listing to reach buyers.'}
          </p>
          <Button
            asChild
            className="mt-5 bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow"
          >
            <Link href="/dashboard/products/new">
              <Plus className="mr-2 h-4 w-4" />
              Add product
            </Link>
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {displayed.map((p, i) => {
            const category = getCategory(p.category);
            const stock = stockLabel(p.stock_status);
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="overflow-hidden">
                  <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                    {/* Image */}
                    <Link
                      href={p.status === 'published' ? `/marketplace/${p.id}` : '#'}
                      className="relative h-20 w-full shrink-0 overflow-hidden rounded-xl sm:h-20 sm:w-28"
                    >
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="h-full w-full object-cover"
                      />
                      {p.status === 'draft' && (
                        <span className="absolute left-1.5 top-1.5 rounded-md bg-gold-500 px-1.5 py-0.5 text-[10px] font-bold uppercase text-gold-foreground">
                          Draft
                        </span>
                      )}
                    </Link>

                    {/* Info */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <Link
                            href={p.status === 'published' ? `/marketplace/${p.id}` : '#'}
                            className="block truncate font-display text-sm font-bold text-foreground transition-colors hover:text-brand-700"
                          >
                            {p.title}
                          </Link>
                          <div className="mt-1 flex flex-wrap items-center gap-2">
                            <Badge variant="outline" className="gap-1 text-xs">
                              {category.label}
                            </Badge>
                            <span
                              className={cn(
                                'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold',
                                stock.className
                              )}
                            >
                              {stock.label}
                            </span>
                          </div>
                        </div>
                        <div className="hidden text-right sm:block">
                          <p className="font-display text-base font-bold text-foreground">
                            {formatPrice(p.price, p.currency)}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            / {p.unit}
                          </p>
                        </div>
                      </div>

                      {/* Stats row */}
                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="h-3.5 w-3.5" />
                          {p.views} views
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="h-3.5 w-3.5" />
                          {p.favorites} favorites
                        </span>
                        <span className="flex items-center gap-1">
                          <ShoppingBag className="h-3.5 w-3.5" />
                          {p.orders} orders
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {timeAgo(p.updated_at)}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 sm:flex-col sm:items-end">
                      <div className="flex gap-1.5">
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="gap-1.5"
                        >
                          <Link href={`/dashboard/products/${p.id}/edit`}>
                            <Edit3 className="h-3.5 w-3.5" />
                            Edit
                          </Link>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          aria-label="Delete product"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
}) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div
        className={`absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-10 ${accent}`}
      />
      <span
        className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-glow`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground">
        {value}
      </p>
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
    </Card>
  );
}

function TabButton({
  active,
  onClick,
  label,
  count,
  icon: Icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all',
        active
          ? 'bg-brand-500 text-white shadow-glow'
          : 'text-muted-foreground hover:bg-accent hover:text-foreground'
      )}
    >
      <Icon className="h-4 w-4" />
      {label}
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 text-xs font-bold',
          active ? 'bg-white/20' : 'bg-secondary'
        )}
      >
        {count}
      </span>
    </button>
  );
}
