'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Loader2,
  ShieldCheck,
  Clock,
  Filter,
  Users as UsersIcon,
} from 'lucide-react';

import { createClient } from '@/lib/supabase/client';
import {
  ACCOUNT_TYPES,
  type Profile,
} from '@/lib/auth-types';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

export default function AdminUsersPage() {
  const [loading, setLoading] = React.useState(true);
  const [users, setUsers] = React.useState<Profile[]>([]);
  const [search, setSearch] = React.useState('');
  const [typeFilter, setTypeFilter] = React.useState<string>('all');
  const [statusFilter, setStatusFilter] = React.useState<string>('all');

  const load = React.useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    let query = supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (typeFilter !== 'all') {
      query = query.eq('account_type', typeFilter);
    }
    if (statusFilter === 'verified') {
      query = query.eq('is_verified', true);
    } else if (statusFilter === 'pending') {
      query = query.eq('is_verified', false);
    }

    const { data } = await query.limit(100);
    setUsers((data as Profile[]) ?? []);
    setLoading(false);
  }, [typeFilter, statusFilter]);

  React.useEffect(() => {
    load();
  }, [load]);

  const filtered = users.filter((u) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      u.full_name?.toLowerCase().includes(q) ||
      u.company_name?.toLowerCase().includes(q) ||
      u.country?.toLowerCase().includes(q) ||
      u.city?.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          User management
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Search, filter and review all platform members.
        </p>
      </div>

      <Card className="p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by name or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex gap-2">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[160px]">
                <Filter className="mr-1.5 h-3.5 w-3.5" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {ACCOUNT_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
        </div>
      ) : filtered.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <UsersIcon className="h-7 w-7" />
          </span>
          <p className="mt-4 font-display text-base font-bold text-foreground">
            No users found
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try adjusting your search or filters.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((u, i) => {
            const type = ACCOUNT_TYPES.find(
              (t) => t.value === u.account_type
            );
            const Icon = type?.icon ?? UsersIcon;
            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
              >
                <Card className="flex items-center gap-3 p-4">
                  <Avatar className="h-12 w-12 ring-2 ring-brand-100">
                    {u.avatar_url ? (
                      <AvatarImage src={u.avatar_url} alt={u.full_name} />
                    ) : null}
                    <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                      {u.full_name?.[0]?.toUpperCase() ?? 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold text-foreground">
                      {u.full_name || 'Unnamed'}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {u.company_name || type?.label}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <Icon className="h-3 w-3" />
                      {type?.label}
                      {u.country ? ` · ${u.country}` : ''}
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
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
