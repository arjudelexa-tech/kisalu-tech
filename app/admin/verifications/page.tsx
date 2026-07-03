'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck,
  Clock,
  Loader2,
  Check,
  X,
  MapPin,
  Briefcase,
} from 'lucide-react';

import { createClient } from '@/lib/supabase/client';
import {
  ACCOUNT_TYPES,
  type Profile,
} from '@/lib/auth-types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function AdminVerificationsPage() {
  const [loading, setLoading] = React.useState(true);
  const [pending, setPending] = React.useState<Profile[]>([]);
  const [actioning, setActioning] = React.useState<string | null>(null);

  const load = React.useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('is_verified', false)
      .order('created_at', { ascending: false })
      .limit(50);
    setPending((data as Profile[]) ?? []);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  async function verify(id: string) {
    setActioning(id);
    const supabase = createClient();
    await supabase
      .from('profiles')
      .update({ is_verified: true })
      .eq('id', id);
    setActioning(null);
    load();
  }

  async function reject(id: string) {
    setActioning(id);
    const supabase = createClient();
    await supabase
      .from('notifications')
      .insert({
        user_id: id,
        title: 'Verification needs more information',
        message:
          'Your verification could not be completed. Please review your profile details and resubmit.',
        type: 'warning',
      });
    setActioning(null);
    load();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Pending verifications
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review and verify new members to build platform trust.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
        </div>
      ) : pending.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <ShieldCheck className="h-7 w-7" />
          </span>
          <p className="mt-4 font-display text-base font-bold text-foreground">
            All caught up
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            No members are waiting for verification.
          </p>
        </Card>
      ) : (
        <div className="space-y-3">
          {pending.map((u, i) => {
            const type = ACCOUNT_TYPES.find(
              (t) => t.value === u.account_type
            );
            return (
              <motion.div
                key={u.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
              >
                <Card className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <Avatar className="h-14 w-14 ring-2 ring-gold-200">
                      {u.avatar_url ? (
                        <AvatarImage src={u.avatar_url} alt={u.full_name} />
                      ) : null}
                      <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-lg font-bold text-white">
                        {u.full_name?.[0]?.toUpperCase() ?? 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-display text-base font-bold text-foreground">
                          {u.full_name || 'Unnamed'}
                        </p>
                        <Badge className="gap-1 bg-gold-50 text-gold-700">
                          <Clock className="h-3 w-3" />
                          Pending
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {type?.label}
                        {u.company_name ? ` · ${u.company_name}` : ''}
                      </p>
                      {u.bio && (
                        <p className="mt-2 line-clamp-2 text-sm text-foreground/80">
                          {u.bio}
                        </p>
                      )}
                      <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                        {u.country && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {[u.city, u.country].filter(Boolean).join(', ')}
                          </span>
                        )}
                        {u.business_category && (
                          <span className="flex items-center gap-1">
                            <Briefcase className="h-3 w-3" />
                            {u.business_category}
                          </span>
                        )}
                        {u.years_experience ? (
                          <span>{u.years_experience} yrs experience</span>
                        ) : null}
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <Button
                        size="sm"
                        onClick={() => verify(u.id)}
                        disabled={actioning === u.id}
                        className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                      >
                        <Check className="mr-1 h-4 w-4" />
                        Verify
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => reject(u.id)}
                        disabled={actioning === u.id}
                        className="border-destructive/30 text-destructive hover:bg-destructive/5"
                      >
                        <X className="mr-1 h-4 w-4" />
                        Request info
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
