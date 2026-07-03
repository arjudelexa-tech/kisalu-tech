'use client';

import * as React from 'react';
import Link from 'next/link';
import { Sprout, ArrowLeft, ShieldCheck, Globe2, TrendingUp } from 'lucide-react';

const heroImage =
  'https://images.pexels.com/photos/1112080/pexels-photo-1112080.jpeg?auto=compress&cs=tinysrgb&w=1400';

const highlights = [
  {
    icon: ShieldCheck,
    title: 'Verified members',
    description: 'Every farmer, buyer and partner is identity-verified.',
  },
  {
    icon: Globe2,
    title: 'Pan-African reach',
    description: 'Trade across West, East and Southern Africa.',
  },
  {
    icon: TrendingUp,
    title: 'Grow your income',
    description: 'Sell direct, cut middlemen, keep more of every harvest.',
  },
];

export function AuthLayout({
  children,
  title,
  subtitle,
  footer,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  footer?: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen lg:grid lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden lg:block">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-800/90 via-brand-700/85 to-brand-900/95" />
        <div className="absolute inset-0 bg-mesh-green opacity-40" />

        <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-white"
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md ring-1 ring-inset ring-white/25">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight">
              Kisalu<span className="text-gold-300">'</span>Tech
            </span>
          </Link>

          <div className="max-w-md">
            <h2 className="font-display text-3xl font-extrabold leading-tight text-white xl:text-4xl">
              The intelligent platform for Africa&apos;s agricultural value
              chain.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Join 48,000+ farmers, suppliers, processors and buyers building
              the future of African agriculture.
            </p>

            <ul className="mt-10 space-y-5">
              {highlights.map((h) => {
                const Icon = h.icon;
                return (
                  <li key={h.title} className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-inset ring-white/20 backdrop-blur-md">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {h.title}
                      </p>
                      <p className="text-sm text-white/70">{h.description}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} Kisalu&apos;Tech. All rights
            reserved.
          </p>
        </div>
      </aside>

      {/* Form panel */}
      <main className="relative flex min-h-screen flex-col bg-background">
        <div className="flex items-center justify-between px-6 py-5 lg:hidden">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Kisalu<span className="text-brand-600">'</span>Tech
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Home
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-6 py-8 sm:px-10">
          <div className="w-full max-w-md">
            <div className="mb-8">
              <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                {subtitle}
              </p>
            </div>
            {children}
            {footer && <div className="mt-6 text-center">{footer}</div>}
          </div>
        </div>
      </main>
    </div>
  );
}
