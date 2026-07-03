'use client';

import * as React from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
  useReducedMotion,
} from 'framer-motion';

import { stats, type Stat } from '@/lib/site-data';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) =>
    Math.round(latest).toLocaleString('en-US')
  );

  React.useEffect(() => {
    if (!inView || reduceMotion) {
      if (reduceMotion) count.set(value);
      return;
    }
    const controls = animate(count, value, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
    });
    return controls.stop;
  }, [inView, value, count, reduceMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const Icon = stat.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-card sm:p-8">
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-500/5 transition-transform duration-700 group-hover:scale-150" />
        <div className="relative">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
            <Icon className="h-6 w-6" />
          </span>
          <p className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </p>
          <p className="mt-1.5 text-sm font-semibold text-foreground">
            {stat.label}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {stat.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function Stats() {
  return (
    <section className="relative -mt-16 pb-20 pt-0 sm:-mt-20">
      <div className="container-max section-pad">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
