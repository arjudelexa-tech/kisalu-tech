'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Sprout,
  Package,
  Factory,
  Truck,
  ShoppingBasket,
  Globe2,
  ArrowRight,
} from 'lucide-react';

import { Button } from '@/components/ui/button';

const steps = [
  {
    icon: Sprout,
    title: 'Produce',
    description: 'Farmers list harvests with verified grade, volume and location.',
  },
  {
    icon: Package,
    title: 'Source',
    description: 'Buyers and processors discover produce and place orders with escrow.',
  },
  {
    icon: Factory,
    title: 'Process',
    description: 'Aggregators and processors turn raw produce into shelf-ready goods.',
  },
  {
    icon: Truck,
    title: 'Move',
    description: 'Matched transporters move produce cold-chain or bulk, tracked live.',
  },
  {
    icon: ShoppingBasket,
    title: 'Sell',
    description: 'Goods reach wholesalers, retailers and restaurants reliably.',
  },
  {
    icon: Globe2,
    title: 'Export',
    description: 'Compliance, traceability and port-ready documentation in one click.',
  },
];

export function ValueChain() {
  return (
    <section id="business" className="relative overflow-hidden py-20 sm:py-28">
      <div className="container-max section-pad">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
            How it works
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            From farm gate to export port,
            <span className="text-gradient-brand"> one flow</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Every step of the value chain lives on a single, traceable workflow —
            so produce moves faster, payments settle safer, and nothing falls
            through the cracks.
          </p>
        </motion.div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.55,
                  delay: (i % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-5xl font-extrabold text-brand-100">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex justify-center"
        >
          <Button
            asChild
            size="lg"
            className="group h-12 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-7 text-base font-semibold text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
          >
            <a href="#start">
              See the full workflow
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
