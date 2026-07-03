'use client';

import { motion } from 'framer-motion';
import { Flag, ShieldAlert, ArrowRight } from 'lucide-react';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function AdminReportsPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Reports
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Member-submitted reports about listings, profiles or messages.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card className="relative overflow-hidden p-10 text-center">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-rose-500/5" />
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-500 to-rose-700 text-white shadow-glow">
            <ShieldAlert className="h-8 w-8" />
          </span>
          <h2 className="mt-5 font-display text-xl font-bold text-foreground">
            No open reports
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            When members flag a listing, profile or message, it will appear
            here for review. The reporting flow is wired into the marketplace
            and will populate this queue automatically.
          </p>
          <div className="mt-6">
            <Button
              asChild
              variant="outline"
              className="group"
            >
              <a href="/admin">
                <Flag className="mr-2 h-4 w-4" />
                Back to admin overview
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </Button>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
