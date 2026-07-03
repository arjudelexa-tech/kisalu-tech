'use client';

import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Users,
  Activity,
  Globe2,
  Sparkles,
} from 'lucide-react';

import { Card } from '@/components/ui/card';

const placeholders = [
  {
    icon: TrendingUp,
    title: 'Signup growth',
    description: 'Weekly new member signups across all account types.',
    accent: 'from-brand-500 to-brand-700',
  },
  {
    icon: Users,
    title: 'Active users',
    description: 'Daily and monthly active members on the platform.',
    accent: 'from-gold-500 to-gold-700',
  },
  {
    icon: Activity,
    title: 'Transaction volume',
    description: 'Value and count of trades settled through escrow.',
    accent: 'from-sky-500 to-brand-600',
  },
  {
    icon: Globe2,
    title: 'Geographic reach',
    description: 'Member distribution by country and region.',
    accent: 'from-emerald-500 to-brand-600',
  },
  {
    icon: BarChart3,
    title: 'Category performance',
    description: 'Listings, orders and revenue by marketplace category.',
    accent: 'from-brand-400 to-emerald-600',
  },
  {
    icon: Sparkles,
    title: 'Engagement',
    description: 'Profile completion, saved items and message volume.',
    accent: 'from-gold-400 to-brand-600',
  },
];

export default function AdminAnalyticsPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Analytics
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Platform-wide metrics and trends. Charts wire up to live data once
          the reporting pipeline is connected.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {placeholders.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Card className="relative h-full overflow-hidden p-6">
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br opacity-5" />
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${p.accent} text-white shadow-glow`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h2 className="mt-4 font-display text-base font-bold text-foreground">
                  {p.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {p.description}
                </p>
                <div className="mt-4 flex h-24 items-end justify-center gap-1.5 rounded-xl bg-secondary/40 p-3">
                  {[40, 65, 50, 80, 60, 95, 75].map((h, idx) => (
                    <div
                      key={idx}
                      className="w-3 rounded-t bg-gradient-to-t from-brand-300 to-brand-600"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <p className="mt-2 text-center text-xs text-muted-foreground">
                  Sample preview · live data coming soon
                </p>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
