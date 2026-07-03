'use client';

import * as React from 'react';
import { motion } from 'framer-motion';

import { partners } from '@/lib/site-data';

export function Partners() {
  const doubled = [...partners, ...partners];
  return (
    <section className="relative border-y border-border/60 bg-secondary/40 py-12">
      <div className="container-max section-pad">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground"
        >
          Powering cooperatives, exporters &amp; institutions across Africa
        </motion.p>
        <div className="mask-fade-r mt-8 overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-10">
            {doubled.map((partner, i) => (
              <div
                key={`${partner.name}-${i}`}
                className="flex items-center gap-3 opacity-70 transition-opacity hover:opacity-100"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-sm font-bold text-white">
                  {partner.logo}
                </span>
                <span className="font-display text-base font-semibold text-foreground/80">
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
