'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { MailCheck, Loader2, ArrowRight, RefreshCw } from 'lucide-react';

import { AuthLayout } from '@/components/auth/auth-layout';
import { Button } from '@/components/ui/button';
import { createClient } from '@/lib/supabase/client';

export default function VerifyEmailPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';
  const [resending, setResending] = React.useState(false);
  const [resent, setResent] = React.useState(false);

  async function handleResend() {
    if (!email) return;
    setResending(true);
    const supabase = createClient();
    await supabase.auth.resend({
      type: 'signup',
      email,
    });
    setResending(false);
    setResent(true);
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="We've sent a verification link to confirm your address."
    >
      <div className="rounded-2xl border border-brand-200 bg-brand-50 p-6 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
          <MailCheck className="h-7 w-7" />
        </span>
        <h2 className="mt-5 font-display text-lg font-bold text-foreground">
          Check your inbox
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {email ? (
            <>
              We sent a verification link to{' '}
              <span className="font-semibold text-foreground">{email}</span>.
              Click the link in the email to activate your account.
            </>
          ) : (
            'We sent a verification link to your email address. Click the link in the email to activate your account.'
          )}
        </p>

        <div className="mt-6 space-y-2.5">
          <Button
            type="button"
            onClick={handleResend}
            disabled={resending || !email}
            variant="outline"
            className="w-full"
          >
            {resending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Resending...
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" />
                {resent ? 'Link resent' : 'Resend verification link'}
              </>
            )}
          </Button>
          <Button
            type="button"
            onClick={() => {
              router.replace('/auth/sign-in');
              router.refresh();
            }}
            className="group w-full bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
          >
            Continue to sign in
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Button>
        </div>

        <p className="mt-5 text-xs text-muted-foreground">
          Wrong email?{' '}
          <Link
            href="/auth/sign-up"
            className="font-semibold text-brand-700 hover:underline"
          >
            Start over
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}
