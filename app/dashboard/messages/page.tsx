'use client';

import { motion } from 'framer-motion';
import { MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function MessagesPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Messages
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Chat with buyers, suppliers and partners across the platform.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card className="relative overflow-hidden p-10 text-center">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/5" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-gold-400/5" />
          <div className="relative">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <MessageSquare className="h-8 w-8" />
            </span>
            <h2 className="mt-5 font-display text-xl font-bold text-foreground">
              Messaging is coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              We&apos;re building a secure, real-time messaging experience so you
              can negotiate, share documents and close deals without leaving
              Kisalu&apos;Tech. You&apos;ll see your conversations here the
              moment it launches.
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-2 sm:flex-row">
              <Button
                asChild
                className="group bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
              >
                <Link href="/#categories">
                  <Sparkles className="mr-2 h-4 w-4" />
                  Explore the marketplace
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/dashboard">Back to overview</Link>
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
