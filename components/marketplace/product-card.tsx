'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Heart,
  GitCompare,
  MapPin,
  Star,
  ShieldCheck,
  Eye,
  Leaf,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getCategory } from '@/lib/marketplace-types';
import {
  formatPrice,
  stockLabel,
  timeAgo,
} from '@/lib/marketplace-utils';
import { useMarketplace } from '@/components/providers/marketplace-provider';
import type { Product } from '@/lib/marketplace-types';

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const { isFavorite, toggleFavorite, isInCompare, toggleCompare } =
    useMarketplace();
  const fav = isFavorite(product.id);
  const inCompare = isInCompare(product.id);
  const stock = stockLabel(product.stock_status);
  const category = getCategory(product.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group h-full"
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card">
        {/* Image */}
        <Link
          href={`/marketplace/${product.id}`}
          className="relative block aspect-[4/3] overflow-hidden"
        >
          <img
            src={product.images[0]}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold backdrop-blur-md',
                stock.className
              )}
            >
              {stock.label}
            </span>
            {product.product_type === 'organic' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-600/90 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                <Leaf className="h-3 w-3" />
                Organic
              </span>
            )}
          </div>

          <div className="absolute right-3 top-3 flex gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                toggleFavorite(product.id);
              }}
              aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all hover:scale-110',
                fav
                  ? 'bg-rose-500 text-white'
                  : 'bg-white/85 text-foreground hover:bg-white'
              )}
            >
              <Heart className={cn('h-4 w-4', fav && 'fill-current')} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                toggleCompare(product.id);
              }}
              aria-label={inCompare ? 'Remove from compare' : 'Add to compare'}
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all hover:scale-110',
                inCompare
                  ? 'bg-brand-600 text-white'
                  : 'bg-white/85 text-foreground hover:bg-white'
              )}
            >
              <GitCompare className="h-4 w-4" />
            </button>
          </div>
        </Link>

        {/* Body */}
        <div className="flex flex-1 flex-col p-4">
          <div className="flex items-center gap-2">
            <span
              className={cn(
                'inline-flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white',
                category.accent
              )}
            >
              {(() => {
                const Icon = category.icon;
                return <Icon className="h-3.5 w-3.5" />;
              })()}
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              {category.label} · {product.subcategory}
            </span>
          </div>

          <Link href={`/marketplace/${product.id}`} className="mt-2">
            <h3 className="line-clamp-2 font-display text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-700">
              {product.title}
            </h3>
          </Link>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Price */}
          <div className="mt-3 flex items-baseline gap-1">
            <span className="font-display text-xl font-extrabold tracking-tight text-foreground">
              {formatPrice(product.price, product.currency)}
            </span>
            <span className="text-xs text-muted-foreground">
              / {product.unit}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Min. order: {product.min_order_quantity} {product.unit}
          </p>

          {/* Location */}
          <div className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {[product.location.city, product.location.country].join(', ')}
          </div>

          {/* Seller */}
          <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3">
            <Avatar className="h-7 w-7">
              <AvatarImage
                src={product.seller.avatar_url}
                alt={product.seller.full_name}
              />
              <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-[10px] font-bold text-white">
                {product.seller.full_name[0]}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 truncate text-xs font-semibold text-foreground">
                {product.seller.company_name}
                {product.seller.is_verified && (
                  <ShieldCheck className="h-3 w-3 shrink-0 text-brand-600" />
                )}
              </p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="h-3 w-3 fill-gold-400 text-gold-400" />
                {product.seller.rating.toFixed(1)} · {timeAgo(product.created_at)}
              </p>
            </div>
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Eye className="h-3 w-3" />
              {product.views}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
