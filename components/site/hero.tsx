'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Search,
  ShieldCheck,
  Star,
  TrendingUp,
  Sprout,
  Truck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const heroImage =
  'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=1920';

const floatingCards = [
  {
    icon: Sprout,
    label: 'Verified farmers',
    value: '48,000+',
    className: 'left-4 top-24 sm:left-8 sm:top-28',
    delay: 0.6,
  },
  {
    icon: ShieldCheck,
    label: 'Escrow protected',
    value: '100%',
    className: 'right-4 top-40 sm:right-10 sm:top-44',
    delay: 0.8,
  },
  {
    icon: TrendingUp,
    label: 'Avg. income lift',
    value: '+38%',
    className: 'left-6 bottom-24 sm:left-16 sm:bottom-28',
    delay: 1.0,
  },
  {
    icon: Truck,
    label: 'Live shipments',
    value: '2,400',
    className: 'right-6 bottom-28 sm:right-14 sm:bottom-32',
    delay: 1.2,
  },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="marketplace"
      className="relative isolate overflow-hidden pt-16 md:pt-20"
    >
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-hero-overlay" aria-hidden />
        <div
          className="absolute inset-0 bg-mesh-green opacity-60"
          aria-hidden
        />
      </div>

      <div className="container-max section-pad relative">
        <div className="flex min-h-[calc(100vh-5rem)] flex-col justify-center py-20 md:py-28">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-gold-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold-400" />
            </span>
            Now live across West, East &amp; Southern Africa
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Connecting Agriculture.
            <br />
            <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-200 bg-clip-text text-transparent">
              Growing Opportunities.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl"
          >
            Kisalu&apos;Tech connects farmers, seed suppliers, processors,
            transporters and buyers on one intelligent platform — so every
            harvest finds its market and every market finds its source.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="group h-12 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-7 text-base font-semibold text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
            >
              <Link href="#start">
                Start Selling
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 rounded-full border-white/40 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
            >
              <Link href="#categories">
                <Search className="mr-2 h-5 w-5" />
                Explore Marketplace
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex items-center gap-3 text-sm text-white/80"
          >
            <div className="flex -space-x-2">
              {[
                'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
                'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
                'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
                'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=80&h=80&fit=crop',
              ].map((src, i) => (
                <span
                  key={i}
                  className="h-8 w-8 overflow-hidden rounded-full border-2 border-white/80 bg-white/20"
                >
                  <img
                    src={src}
                    alt=""
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </span>
              ))}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 text-gold-300">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="font-medium text-white">
                Trusted by 48,000+ farmers
              </span>
            </div>
          </motion.div>
        </div>

        {!reduceMotion &&
          floatingCards.map((card) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: card.delay,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  'absolute hidden lg:block',
                  card.className
                )}
              >
                <div className="animate-float">
                  <div className="glass-card flex items-center gap-3 rounded-2xl px-4 py-3 shadow-card">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        {card.label}
                      </p>
                      <p className="font-display text-lg font-bold text-foreground">
                        {card.value}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
