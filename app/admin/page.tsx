'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Users,
  ShieldCheck,
  Flag,
  BarChart3,
  ArrowRight,
  Loader2,
  UserCog,
  TrendingUp,
  Activity,
  Clock,
} from 'lucide-react';

import { createClient } from '@/lib/supabase/client';
import { ACCOUNT_TYPES, type Profile } from '@/lib/auth-types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

export default function AdminOverviewPage() {
  const [loading, setLoading] = React.useState(true);
  const [totalUsers, setTotalUsers] = React.useState(0);
  const [pendingVerifications, setPendingVerifications] = React.useState(0);
  const [reports, setReports] = React.useState(0);
  const [recentUsers, setRecentUsers] = React.useState<Profile[]>([]);
  const [byType, setByType] = React.useState<Record<string, number>>({});

  React.useEffect(() => {
    let cancelled = false;
    (async () => {
      const supabase = createClient();
      const [
        { count: total },
        { count: pending },
        { count: reportsCount },
        { data: recent },
      ] = await Promise.all([
        supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true }),
        supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true })
          .eq('is_verified', false),
        supabase
          .from('notifications')
          .select('id', { count: 'exact', head: true })
          .eq('type', 'report'),
        supabase
          .from('profiles')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(6),
      ]);

      if (cancelled) return;
      setTotalUsers(total ?? 0);
      setPendingVerifications(pending ?? 0);
      setReports(reportsCount ?? 0);
      setRecentUsers((recent as Profile[]) ?? []);

      // counts by account type
      const typeCounts: Record<string, number> = {};
      for (const t of ACCOUNT_TYPES) {
        const { count } = await supabase
          .from('profiles')
          .select('id', { count: 'exact', head: true })
          .eq('account_type', t.value);
        typeCounts[t.value] = count ?? 0;
      }
      if (!cancelled) setByType(typeCounts);
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  const maxType = Math.max(1, ...Object.values(byType));

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Admin overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Platform health, user management and verification queue.
        </p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={Users}
          label="Total users"
          value={totalUsers}
          accent="from-brand-500 to-brand-700"
          href="/admin/users"
        />
        <KpiCard
          icon={ShieldCheck}
          label="Pending verifications"
          value={pendingVerifications}
          accent="from-gold-500 to-gold-700"
          href="/admin/verifications"
        />
        <KpiCard
          icon={Flag}
          label="Open reports"
          value={reports}
          accent="from-rose-500 to-rose-700"
          href="/admin/reports"
        />
        <KpiCard
          icon={Activity}
          label="Account types"
          value={Object.values(byType).filter((v) => v > 0).length}
          accent="from-sky-500 to-brand-600"
          href="/admin/analytics"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Recent users */}
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-foreground">
              Recent users
            </h2>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/users">
                Manage all
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="mt-4 space-y-2">
            {recentUsers.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No users yet.
              </p>
            ) : (
              recentUsers.map((u) => {
                const type = ACCOUNT_TYPES.find(
                  (t) => t.value === u.account_type
                );
                return (
                  <div
                    key={u.id}
                    className="flex items-center gap-3 rounded-xl border border-border/60 bg-secondary/30 p-3"
                  >
                    <Avatar className="h-10 w-10 ring-2 ring-brand-100">
                      {u.avatar_url ? (
                        <AvatarImage src={u.avatar_url} alt={u.full_name} />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
                        {u.full_name?.[0]?.toUpperCase() ?? 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-bold text-foreground">
                        {u.full_name || 'Unnamed'}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {type?.label ?? u.account_type}
                        {u.company_name ? ` · ${u.company_name}` : ''}
                      </p>
                    </div>
                    {u.is_verified ? (
                      <Badge className="gap-1 bg-brand-50 text-brand-700">
                        <ShieldCheck className="h-3 w-3" />
                        Verified
                      </Badge>
                    ) : (
                      <Badge className="gap-1 bg-gold-50 text-gold-700">
                        <Clock className="h-3 w-3" />
                        Pending
                      </Badge>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </Card>

        {/* Users by type */}
        <Card className="p-6">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
            <BarChart3 className="h-5 w-5 text-brand-600" />
            Users by type
          </h2>
          <div className="mt-4 space-y-3">
            {ACCOUNT_TYPES.map((t) => {
              const count = byType[t.value] ?? 0;
              const pct = Math.round((count / maxType) * 100);
              return (
                <div key={t.value}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">
                      {t.label}
                    </span>
                    <span className="tabular-nums text-muted-foreground">
                      {count}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        'h-full rounded-full bg-gradient-to-r',
                        t.accent
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Analytics placeholders */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
            <TrendingUp className="h-5 w-5" />
          </span>
          <p className="mt-4 font-display text-sm font-bold text-foreground">
            Growth analytics
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Signups, retention and activation trends — coming online next.
          </p>
        </Card>
        <Card className="p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-gold-500 to-gold-700 text-white shadow-glow">
            <UserCog className="h-5 w-5" />
          </span>
          <p className="mt-4 font-display text-sm font-bold text-foreground">
            Verification throughput
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Average time-to-verify and reviewer workload — coming soon.
          </p>
        </Card>
        <Card className="p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-brand-600 text-white shadow-glow">
            <Activity className="h-5 w-5" />
          </span>
          <p className="mt-4 font-display text-sm font-bold text-foreground">
            Platform activity
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Daily active users and session depth — wiring in progress.
          </p>
        </Card>
      </div>
    </div>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  accent,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  accent: string;
  href: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={href}>
        <Card className="group relative overflow-hidden p-5 transition-all hover:-translate-y-0.5 hover:shadow-card">
          <div
            className={cn(
              'absolute -right-6 -top-6 h-20 w-20 rounded-full bg-gradient-to-br opacity-10',
              accent
            )}
          />
          <span
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-glow',
              accent
            )}
          >
            <Icon className="h-5 w-5" />
          </span>
          <p className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground">
            {value.toLocaleString('en-US')}
          </p>
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
        </Card>
      </Link>
    </motion.div>
  );
}
