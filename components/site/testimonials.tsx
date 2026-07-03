'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, MapPin } from 'lucide-react';

import { testimonials, type Testimonial } from '@/lib/site-data';

function TestimonialCard({ item, index }: { item: Testimonial; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex h-full flex-col rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-8"
    >
      <span className="absolute right-6 top-6 text-brand-100 transition-colors group-hover:text-brand-200">
        <Quote className="h-10 w-10" />
      </span>

      <div className="flex items-center gap-1 text-gold-400">
        {Array.from({ length: item.rating }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" />
        ))}
      </div>

      <p className="mt-5 flex-1 text-base leading-relaxed text-foreground/90">
        &ldquo;{item.quote}&rdquo;
      </p>

      <div className="mt-6 flex items-center gap-3 border-t border-border/60 pt-5">
        <span className="h-12 w-12 overflow-hidden rounded-full ring-2 ring-brand-100">
          <img
            src={item.avatar}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-foreground">
            {item.name}
          </p>
          <p className="text-xs text-muted-foreground">{item.role}</p>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <MapPin className="h-3 w-3" />
            {item.location}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-20 sm:py-28">
      <div className="absolute inset-0 -z-10 bg-mesh-green opacity-50" />
      <div className="container-max section-pad">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-gold-200 bg-gold-50 px-3.5 py-1.5 text-xs font-semibold text-gold-700">
            Stories from the field
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            Trusted by the people who
            <span className="text-gradient-brand"> feed a continent</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Real outcomes from farmers, buyers, suppliers and logistics partners
            building their businesses on Kisalu&apos;Tech.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, i) => (
            <TestimonialCard key={item.name} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
