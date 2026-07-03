'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu, Bell, Search, ShieldCheck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/components/providers/auth-provider';

export function DashboardTopbar({ onMenu }: { onMenu: () => void }) {
  const { profile, isAdmin } = useAuth();
  const [unread, setUnread] = React.useState(0);

  React.useEffect(() => {
    // Lightweight unread count; the Notifications page is the source of truth.
    let cancelled = false;
    (async () => {
      const supabase = (await import('@/lib/supabase/client')).createClient();
      const { count } = await supabase
        .from('notifications')
        .select('id', { count: 'exact', head: true })
        .eq('read', false);
      if (!cancelled) setUnread(count ?? 0);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
      <Button
        variant="ghost"
        size="icon"
        className="lg:hidden"
        onClick={onMenu}
        aria-label="Open sidebar"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search the marketplace..."
          className="h-9 rounded-full pl-9"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {isAdmin && (
          <Button
            asChild
            variant="outline"
            size="sm"
            className="hidden gap-1.5 border-brand-200 text-brand-700 hover:bg-brand-50 sm:flex"
          >
            <Link href="/admin">
              <ShieldCheck className="h-4 w-4" />
              Admin
            </Link>
          </Button>
        )}
        <Button
          asChild
          variant="ghost"
          size="icon"
          className="relative"
          aria-label="Notifications"
        >
          <Link href="/dashboard/notifications">
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold-500 px-1 text-[10px] font-bold text-gold-foreground">
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </Link>
        </Button>
        <Link
          href="/dashboard/profile"
          className="flex items-center"
          aria-label="Your profile"
        >
          <Avatar className="h-9 w-9 ring-2 ring-brand-100">
            {profile?.avatar_url ? (
              <AvatarImage src={profile.avatar_url} alt={profile.full_name} />
            ) : null}
            <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
              {profile?.full_name?.[0]?.toUpperCase() ?? 'U'}
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
