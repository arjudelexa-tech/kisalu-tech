'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  User,
  Bell,
  MessageSquare,
  Bookmark,
  Settings,
  LogOut,
  Sprout,
  ShieldCheck,
  X,
  Package,
} from 'lucide-react';

import { cn } from '@/lib/utils';
import { useAuth } from '@/components/providers/auth-provider';
import { getAccountType } from '@/lib/auth-types';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My Products', href: '/dashboard/products', icon: Package },
  { label: 'My Profile', href: '/dashboard/profile', icon: User },
  { label: 'Notifications', href: '/dashboard/notifications', icon: Bell },
  { label: 'Messages', href: '/dashboard/messages', icon: MessageSquare },
  { label: 'Saved Items', href: '/dashboard/saved', icon: Bookmark },
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const accountType = profile
    ? getAccountType(profile.account_type)
    : null;
  const Icon = accountType?.icon ?? Sprout;

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border/60 bg-card transition-transform duration-300 ease-spring lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border/60 px-5">
          <Link href="/dashboard" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Kisalu<span className="text-brand-600">'</span>Tech
            </span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="border-b border-border/60 p-4">
          <Link
            href="/dashboard/profile"
            className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-accent"
          >
            <Avatar className="h-11 w-11 ring-2 ring-brand-100">
              {profile?.avatar_url ? (
                <AvatarImage src={profile.avatar_url} alt={profile.full_name} />
              ) : null}
              <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                {profile?.full_name?.[0]?.toUpperCase() || <User className="h-5 w-5" />}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-sm font-bold text-foreground">
                {profile?.full_name || 'New member'}
              </p>
              <p className="flex items-center gap-1 text-xs text-muted-foreground">
                <Icon className="h-3 w-3" />
                {accountType?.label ?? 'Member'}
              </p>
            </div>
          </Link>
          {profile?.is_verified && (
            <Badge className="mt-3 w-full justify-center gap-1 bg-brand-50 text-brand-700 hover:bg-brand-100">
              <ShieldCheck className="h-3 w-3" />
              Verified
            </Badge>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href));
            const ItemIcon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-brand-50 text-brand-800'
                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                )}
              >
                <ItemIcon className="h-4.5 w-4.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border/60 p-3">
          <button
            onClick={signOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/5 hover:text-destructive"
          >
            <LogOut className="h-4.5 w-4.5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
