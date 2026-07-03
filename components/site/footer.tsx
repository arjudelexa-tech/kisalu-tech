'use client';

import * as React from 'react';
import Link from 'next/link';
import { Sprout, Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerSections = [
  {
    title: 'Marketplace',
    links: [
      { label: 'Farmers', href: '#category-farmers' },
      { label: 'Seeds & Inputs', href: '#category-seeds' },
      { label: 'Processors', href: '#category-transformers' },
      { label: 'Transporters', href: '#category-transporters' },
      { label: 'Buyers', href: '#category-buyers' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { label: 'How it works', href: '#how' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Verification', href: '#verification' },
      { label: 'Escrow & Payments', href: '#payments' },
      { label: 'Mobile app', href: '#app' },
    ],
  },
  {
    title: 'For Business',
    links: [
      { label: 'Cooperatives', href: '#cooperatives' },
      { label: 'NGOs & Government', href: '#institutions' },
      { label: 'Investors', href: '#investors' },
      { label: 'Export desk', href: '#export' },
      { label: 'API & integrations', href: '#api' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', href: '#about' },
      { label: 'Careers', href: '#careers' },
      { label: 'Press', href: '#press' },
      { label: 'Contact', href: '#contact' },
      { label: 'Blog', href: '#blog' },
    ],
  },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter / X', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-gradient-to-b from-brand-50/40 to-background">
      <div className="container-max section-pad py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="group flex items-center gap-2.5"
              aria-label="Kisalu'Tech home"
            >
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                <Sprout className="h-5 w-5" />
                <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
              </span>
              <span className="font-display text-xl font-bold tracking-tight">
                Kisalu<span className="text-brand-600">'</span>Tech
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              The intelligent platform connecting Africa&apos;s agricultural
              value chain — from the farm gate to the export port — on one
              trusted network.
            </p>

            <form
              className="mt-7"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Newsletter signup"
            >
              <label
                htmlFor="newsletter"
                className="text-xs font-semibold uppercase tracking-wide text-muted-foreground"
              >
                Get product updates
              </label>
              <div className="mt-2 flex items-center gap-2">
                <Input
                  id="newsletter"
                  type="email"
                  placeholder="you@farm.co"
                  className="h-11 rounded-full border-border/60 bg-card"
                  aria-label="Email address"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-display text-sm font-bold text-foreground">
                  {section.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground transition-colors hover:text-brand-700"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Kisalu&apos;Tech. All rights
            reserved. Built for Africa&apos;s agricultural future.
          </p>
          <div className="flex items-center gap-2">
            {socials.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/60 bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:text-brand-700"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
