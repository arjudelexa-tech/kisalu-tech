'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

import { categories, type Category } from '@/lib/site-data';
import { cn } from '@/lib/utils';

function CategoryCard({ category, index }: { category: Category; index: number }) {
  const Icon = category.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <Link
        href={`#category-${category.name.toLowerCase()}`}
        className="relative block h-full overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card"
      >
        <div className="relative h-44 overflow-hidden sm:h-52">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-spring group-hover:scale-110"
          />
          <div
            className={cn(
              'absolute inset-0 bg-gradient-to-t opacity-80',
              category.accent
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold text-foreground backdrop-blur-md">
            {category.count}
          </span>
          <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-all duration-500 group-hover:bg-gold-400 group-hover:text-gold-foreground">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                'inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br text-white shadow-glow',
                category.accent
              )}
            >
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="font-display text-xl font-bold tracking-tight text-foreground">
              {category.name}
            </h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {category.description}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}

export function Categories() {
  return (
    <section id="categories" className="relative py-20 sm:py-28">
      <div className="container-max section-pad">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
            One platform · every actor
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            The full agricultural value chain,
            <span className="text-gradient-brand"> connected</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            From the seed in the soil to the produce on the shelf — find every
            partner you need across six verified categories.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <CategoryCard key={category.name} category={category} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
