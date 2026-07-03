'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  TrendingUp,
  Package,
  MessageSquare,
  Bookmark,
  ShieldCheck,
  Sparkles,
  Bell,
  CheckCircle2,
  Clock,
  ShoppingBasket,
} from 'lucide-react';

import { useAuth } from '@/components/providers/auth-provider';
import { getAccountType, type Notification } from '@/lib/auth-types';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const quickActions = [
  {
    label: 'Edit your profile',
    href: '/dashboard/profile',
    description: 'Update photo, bio and contact details',
    icon: ShieldCheck,
  },
  {
    label: 'My products',
    href: '/dashboard/products',
    description: 'Manage listings, drafts and performance',
    icon: Package,
  },
  {
    label: 'Browse marketplace',
    href: '/marketplace',
    description: 'Discover produce, suppliers and buyers',
    icon: ShoppingBasket,
  },
  {
    label: 'Saved items',
    href: '/dashboard/saved',
    description: 'Revisit listings you bookmarked',
    icon: Bookmark,
  },
];

export default function DashboardOverviewPage() {
  const { profile, user } = useAuth();
  const accountType = profile ? getAccountType(profile.account_type) : null;
  const [notifications, setNotifications] = React.useState<Notification[]>([]);
  const [savedCount, setSavedCount] = React.useState(0);

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      const { data: notifs } = await supabase
        .from('notifications')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);
      const { count } = await supabase
        .from('saved_items')
        .select('id', { count: 'exact', head: true });
      if (!cancelled) {
        setNotifications((notifs as Notification[]) ?? []);
        setSavedCount(count ?? 0);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const completion = React.useMemo(() => {
    if (!profile) return 0;
    const fields = [
      profile.full_name,
      profile.company_name,
      profile.bio,
      profile.avatar_url,
      profile.cover_url,
      profile.country,
      profile.city,
      profile.phone,
      profile.website,
      profile.business_category,
      profile.years_experience,
      profile.certifications?.length ? 'x' : '',
      profile.products_services?.length ? 'x' : '',
      profile.gallery?.length ? 'x' : '',
    ];
    const filled = fields.filter((f) => f && String(f).trim()).length;
    return Math.round((filled / fields.length) * 100);
  }, [profile]);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Welcome banner */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-brand-700/30 bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-6 shadow-card sm:p-8"
      >
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gold-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white/80">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Welcome back, {profile?.full_name?.split(' ')[0] || 'member'}
            </h1>
            <p className="mt-2 max-w-lg text-sm text-white/85">
              {accountType?.label} dashboard · {profile?.company_name || 'Set your company name to build trust.'}
            </p>
          </div>
          <Button
            asChild
            className="group shrink-0 bg-gradient-to-r from-gold-300 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-400 hover:to-gold-600"
          >
            <Link href="/dashboard/profile">
              Complete profile
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
        </div>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          icon={Sparkles}
          label="Profile completion"
          value={`${completion}%`}
          accent="from-brand-500 to-brand-700"
          hint={completion < 100 ? 'Keep going to build trust' : 'All set!'}
        />
        <StatCard
          icon={Bell}
          label="Notifications"
          value={String(notifications.length)}
          accent="from-gold-500 to-gold-700"
          hint="Recent updates"
        />
        <StatCard
          icon={Bookmark}
          label="Saved items"
          value={String(savedCount)}
          accent="from-sky-500 to-brand-600"
          hint="Bookmarked listings"
        />
        <StatCard
          icon={TrendingUp}
          label="Account type"
          value={accountType?.label ?? '—'}
          accent="from-emerald-500 to-brand-600"
          hint={profile?.is_verified ? 'Verified member' : 'Pending verification'}
          small
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Quick actions */}
        <Card className="lg:col-span-2 p-6">
          <h2 className="font-display text-lg font-bold text-foreground">
            Quick actions
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Jump to the most common tasks.
          </p>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quickActions.map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.href}
                  href={a.href}
                  className="group flex items-start gap-3 rounded-2xl border border-border/60 bg-secondary/30 p-4 transition-all hover:-translate-y-0.5 hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-sm font-bold text-foreground">
                      {a.label}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {a.description}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-brand-700" />
                </Link>
              );
            })}
          </div>
        </Card>

        {/* Profile summary */}
        <Card className="p-6">
          <h2 className="font-display text-lg font-bold text-foreground">
            Your profile
          </h2>
          <div className="mt-4 flex flex-col items-center text-center">
            <Avatar className="h-20 w-20 ring-4 ring-brand-100">
              {profile?.avatar_url ? (
                <AvatarImage
                  src={profile.avatar_url}
                  alt={profile.full_name}
                />
              ) : null}
              <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white">
                {profile?.full_name?.[0]?.toUpperCase() ?? 'U'}
              </AvatarFallback>
            </Avatar>
            <p className="mt-3 font-display text-base font-bold text-foreground">
              {profile?.full_name || 'New member'}
            </p>
            <p className="text-sm text-muted-foreground">
              {accountType?.label}
            </p>
            {profile?.is_verified ? (
              <Badge className="mt-2 gap-1 bg-brand-50 text-brand-700">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </Badge>
            ) : (
              <Badge className="mt-2 gap-1 bg-gold-50 text-gold-700">
                <Clock className="h-3 w-3" />
                Verification pending
              </Badge>
            )}
          </div>
          <div className="mt-5 space-y-2 text-sm">
            <Row label="Email" value={user?.email ?? '—'} />
            <Row
              label="Location"
              value={
                [profile?.city, profile?.country].filter(Boolean).join(', ') ||
                '—'
              }
            />
            <Row
              label="Member since"
              value={
                profile?.created_at
                  ? new Date(profile.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      year: 'numeric',
                    })
                  : '—'
              }
            />
          </div>
          <Button asChild variant="outline" className="mt-5 w-full">
            <Link href="/dashboard/profile">Edit profile</Link>
          </Button>
        </Card>
      </div>

      {/* Recent notifications */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-foreground">
            Recent notifications
          </h2>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/notifications">
              View all
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-4 space-y-2">
          {notifications.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-10 text-center">
              <CheckCircle2 className="h-8 w-8 text-brand-500" />
              <p className="mt-2 text-sm font-medium text-foreground">
                You&apos;re all caught up
              </p>
              <p className="text-xs text-muted-foreground">
                New notifications will appear here.
              </p>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-secondary/30 p-3"
              >
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                  <Bell className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground">
                    {n.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{n.message}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(n.created_at).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  accent,
  hint,
  small,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  accent: string;
  hint: string;
  small?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Card className="relative overflow-hidden p-5">
        <div
          className={`absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-10 ${accent}`}
        />
        <span
          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-glow`}
        >
          <Icon className="h-5 w-5" />
        </span>
        <p
          className={`mt-4 font-display font-extrabold tracking-tight text-foreground ${
            small ? 'text-base' : 'text-2xl'
          }`}
        >
          {value}
        </p>
        <p className="text-xs font-medium text-muted-foreground">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground/80">{hint}</p>
      </Card>
    </motion.div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border/40 py-2 last:border-b-0">
      <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <span className="truncate text-right text-sm font-medium text-foreground">
        {value}
      </span>
    </div>
  );
}
