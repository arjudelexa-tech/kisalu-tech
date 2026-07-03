'use client';

import Link from 'next/link';
import { Star, ShieldCheck, MapPin, MessageSquare, ArrowRight } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Seller } from '@/lib/marketplace-types';
import { getAccountType } from '@/lib/auth-types';

export function SellerPreview({
  seller,
  productCount = 0,
}: {
  seller: Seller;
  productCount?: number;
}) {
  const accountType = getAccountType(seller.account_type);
  const Icon = accountType.icon;

  return (
    <Card className="overflow-hidden">
      <div className="relative h-20 bg-gradient-to-br from-brand-700 to-brand-900">
        <div className="absolute inset-0 bg-mesh-green opacity-30" />
      </div>
      <div className="px-5 pb-5">
        <div className="-mt-10 flex items-end gap-3">
          <Avatar className="h-16 w-16 ring-4 ring-card">
            <AvatarImage src={seller.avatar_url} alt={seller.full_name} />
            <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white">
              {seller.full_name[0]}
            </AvatarFallback>
          </Avatar>
          {seller.is_verified && (
            <Badge className="mb-1 gap-1 bg-brand-50 text-brand-700">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </Badge>
          )}
        </div>

        <Link
          href={`/marketplace/seller/${seller.id}`}
          className="mt-3 block"
        >
          <h3 className="font-display text-lg font-bold tracking-tight text-foreground transition-colors hover:text-brand-700">
            {seller.company_name}
          </h3>
        </Link>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Icon className="h-3.5 w-3.5" />
          {accountType.label}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
          <span className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
            <span className="font-semibold text-foreground">
              {seller.rating.toFixed(1)}
            </span>
            <span className="text-muted-foreground">
              ({seller.review_count})
            </span>
          </span>
          <span className="flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" />
            {seller.city}, {seller.country}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-secondary/40 p-2.5">
            <p className="font-display text-sm font-bold text-foreground">
              {productCount}
            </p>
            <p className="text-xs text-muted-foreground">Products</p>
          </div>
          <div className="rounded-xl bg-secondary/40 p-2.5">
            <p className="font-display text-sm font-bold text-foreground">
              {seller.years_active}y
            </p>
            <p className="text-xs text-muted-foreground">Active</p>
          </div>
          <div className="rounded-xl bg-secondary/40 p-2.5">
            <p className="font-display text-sm font-bold text-foreground">
              {seller.response_rate}%
            </p>
            <p className="text-xs text-muted-foreground">Responds</p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Button
            asChild
            className="group flex-1 bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
          >
            <Link href={`/marketplace/seller/${seller.id}`}>
              View profile
              <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button variant="outline" className="flex-1">
            <MessageSquare className="mr-1.5 h-4 w-4" />
            Contact
          </Button>
        </div>
      </div>
    </Card>
  );
}
