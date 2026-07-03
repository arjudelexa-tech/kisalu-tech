'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu, Sprout, ArrowRight, LayoutDashboard } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { navLinks } from '@/lib/site-data';
import { useAuth } from '@/components/providers/auth-provider';

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const { user, profile } = useAuth();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 24);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          'transition-all duration-500 ease-spring',
          scrolled
            ? 'glass shadow-soft border-b border-white/40'
            : 'bg-transparent'
        )}
      >
        <nav className="container-max section-pad flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            className="group flex items-center gap-2.5"
            aria-label="Kisalu'Tech home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Sprout className="h-5 w-5" />
              <span className="absolute inset-0 rounded-xl ring-1 ring-inset ring-white/20" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-foreground">
              Kisalu<span className="text-brand-600">'</span>Tech
            </span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            {user ? (
              <>
                <Button
                  asChild
                  variant="ghost"
                  className="gap-1.5 text-foreground/80 hover:text-foreground"
                >
                  <Link href="/dashboard">
                    <LayoutDashboard className="h-4 w-4" />
                    Dashboard
                  </Link>
                </Button>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center"
                  aria-label="Your profile"
                >
                  <Avatar className="h-9 w-9 ring-2 ring-brand-100">
                    {profile?.avatar_url ? (
                      <AvatarImage
                        src={profile.avatar_url}
                        alt={profile.full_name}
                      />
                    ) : null}
                    <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
                      {profile?.full_name?.[0]?.toUpperCase() ?? 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Link>
              </>
            ) : (
              <>
                <Button
                  asChild
                  variant="ghost"
                  className="text-foreground/80 hover:text-foreground"
                >
                  <Link href="/auth/sign-in">Sign in</Link>
                </Button>
                <Button
                  asChild
                  className="group bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
                >
                  <Link href="/auth/sign-up">
                    Start Selling
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </Button>
              </>
            )}
          </div>

          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    'rounded-lg',
                    scrolled ? 'text-foreground' : 'text-foreground'
                  )}
                  aria-label="Open menu"
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[88%] sm:w-96 border-l-0 bg-background"
              >
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <div className="flex h-full flex-col">
                  <div className="flex items-center gap-2.5 pb-8">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                      <Sprout className="h-5 w-5" />
                    </span>
                    <span className="font-display text-lg font-bold">
                      Kisalu<span className="text-brand-600">'</span>Tech
                    </span>
                  </div>

                  <ul className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block rounded-xl px-4 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex flex-col gap-3 pt-6">
                    {user ? (
                      <Button
                        asChild
                        className="w-full justify-center bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow"
                      >
                        <Link href="/dashboard" onClick={() => setOpen(false)}>
                          <LayoutDashboard className="mr-1.5 h-4 w-4" />
                          Go to dashboard
                        </Link>
                      </Button>
                    ) : (
                      <>
                        <Button
                          asChild
                          variant="outline"
                          className="w-full justify-center"
                        >
                          <Link href="/auth/sign-in" onClick={() => setOpen(false)}>
                            Sign in
                          </Link>
                        </Button>
                        <Button
                          asChild
                          className="w-full justify-center bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold"
                        >
                          <Link href="/auth/sign-up" onClick={() => setOpen(false)}>
                            Start Selling
                            <ArrowRight className="ml-1.5 h-4 w-4" />
                          </Link>
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}
