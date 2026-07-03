'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowRight, ArrowLeft, AlertCircle, Check } from 'lucide-react';

import { AuthLayout } from '@/components/auth/auth-layout';
import { PasswordInput } from '@/components/auth/password-input';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';
import {
  ACCOUNT_TYPES,
  type AccountTypeValue,
} from '@/lib/auth-types';
import { cn } from '@/lib/utils';

export default function SignUpPage() {
  const router = useRouter();

  const [step, setStep] = React.useState<'account' | 'details'>('account');
  const [accountType, setAccountType] =
    React.useState<AccountTypeValue | null>(null);
  const [fullName, setFullName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirm, setConfirm] = React.useState('');
  const [acceptTerms, setAcceptTerms] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  function handleSelectType(value: AccountTypeValue) {
    setAccountType(value);
  }

  function handleContinueToDetails() {
    if (!accountType) {
      setError('Please select an account type to continue.');
      return;
    }
    setError(null);
    setStep('details');
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (!acceptTerms) {
      setError('Please accept the terms to create your account.');
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          account_type: accountType,
        },
      },
    });

    if (error) {
      setLoading(false);
      setError(
        error.message.includes('already')
          ? 'An account with this email already exists. Try signing in instead.'
          : error.message
      );
      return;
    }

    // Email confirmation is OFF, so a session should be returned immediately.
    if (data.session) {
      router.replace('/onboarding');
      router.refresh();
    } else {
      router.replace('/auth/verify-email?email=' + encodeURIComponent(email));
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join the Kisalu'Tech network and start trading across Africa."
      footer={
        <p className="text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href="/auth/sign-in"
            className="font-semibold text-brand-700 transition-colors hover:text-brand-800"
          >
            Sign in
          </Link>
        </p>
      }
    >
      {error && (
        <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {step === 'account' ? (
        <div>
          <p className="mb-4 text-sm font-medium text-foreground">
            Choose your account type
          </p>
          <div className="grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2">
            {ACCOUNT_TYPES.map((t) => {
              const Icon = t.icon;
              const selected = accountType === t.value;
              return (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => handleSelectType(t.value)}
                  className={cn(
                    'group relative flex items-start gap-3 rounded-2xl border p-3.5 text-left transition-all duration-200',
                    selected
                      ? 'border-brand-500 bg-brand-50 shadow-glow'
                      : 'border-border bg-card hover:border-brand-300 hover:bg-accent'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                      t.accent
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-foreground">
                      {t.label}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                      {t.description}
                    </p>
                  </div>
                  {selected && (
                    <span className="absolute right-2.5 top-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            onClick={handleContinueToDetails}
            className="group mt-6 h-11 w-full rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
          >
            Continue
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <button
            type="button"
            onClick={() => setStep('account')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Change account type
          </button>

          {accountType && (
            <div className="flex items-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2.5">
              {(() => {
                const Icon = ACCOUNT_TYPES.find(
                  (t) => t.value === accountType
                )!.icon;
                return (
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                );
              })()}
              <p className="text-sm font-semibold text-brand-800">
                {ACCOUNT_TYPES.find((t) => t.value === accountType)!.label}
              </p>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input
              id="fullName"
              required
              autoComplete="name"
              placeholder="Amara Diallo"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@farm.co"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <PasswordInput
              id="password"
              required
              autoComplete="new-password"
              placeholder="At least 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm">Confirm password</Label>
            <PasswordInput
              id="confirm"
              required
              autoComplete="new-password"
              placeholder="Re-enter your password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>

          <label className="flex items-start gap-2.5 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-border text-brand-600 focus:ring-brand-500"
            />
            <span>
              I agree to the{' '}
              <Link href="/terms" className="font-medium text-brand-700 hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="font-medium text-brand-700 hover:underline">
                Privacy Policy
              </Link>
              .
            </span>
          </label>

          <Button
            type="submit"
            disabled={loading}
            className="group h-11 w-full rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-gold-foreground shadow-glow-gold hover:from-gold-500 hover:to-gold-600"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating account...
              </>
            ) : (
              <>
                Create account
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </Button>
        </form>
      )}
    </AuthLayout>
  );
}
