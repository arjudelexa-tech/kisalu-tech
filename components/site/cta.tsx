'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Search } from 'lucide-react';

import { Button } from '@/components/ui/button';

const ctaImage =
  'https://images.pexels.com/photos/2284166/pexels-photo-2284166.jpeg?auto=compress&cs=tinysrgb&w=1600';

export function Cta() {
  return (
    <section id="start" className="relative py-20 sm:py-28">
      <div className="container-max section-pad">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-brand-700/40 bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-16 shadow-card sm:px-12 sm:py-20 md:px-16"
        >
          <div
            className="absolute inset-0 -z-10 bg-cover bg-center opacity-20"
            style={{ backgroundImage: `url(${ctaImage})` }}
            aria-hidden
          />
          <div
            className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gold-400/20 blur-3xl"
            aria-hidden
          />
          <div
            className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-brand-400/20 blur-3xl"
            aria-hidden
          />

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md">
              Join 48,000+ members today
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
              Your harvest deserves a
              <span className="block bg-gradient-to-r from-gold-200 via-gold-300 to-gold-100 bg-clip-text text-transparent">
                bigger market
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Create your free profile, get verified, and start trading with
              buyers, suppliers and partners across Africa in minutes.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group h-12 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-7 text-base font-semibold text-gold-foreground shadow-glow-gold hover:from-gold-400 hover:to-gold-600"
              >
                <a href="#signup">
                  Start Selling
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/30 bg-white/10 px-7 text-base font-semibold text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
              >
                <a href="#categories">
                  <Search className="mr-2 h-5 w-5" />
                  Explore Marketplace
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
