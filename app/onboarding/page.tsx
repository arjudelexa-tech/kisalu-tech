'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sprout,
  ArrowRight,
  ArrowLeft,
  Loader2,
  Check,
  User,
  MapPin,
  Phone,
  Briefcase,
  Award,
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { createClient } from '@/lib/supabase/client';
import {
  ACCOUNT_TYPES,
  COUNTRIES,
  type Profile,
} from '@/lib/auth-types';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 0, label: 'Basics', icon: User },
  { id: 1, label: 'Location', icon: MapPin },
  { id: 2, label: 'Contact', icon: Phone },
  { id: 3, label: 'Business', icon: Briefcase },
  { id: 4, label: 'Certifications', icon: Award },
  { id: 5, label: 'Gallery', icon: ImageIcon },
  { id: 6, label: 'Review', icon: CheckCircle2 },
];

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();

  const [profile, setProfile] = React.useState<Profile | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [step, setStep] = React.useState(0);

  // form state
  const [fullName, setFullName] = React.useState('');
  const [companyName, setCompanyName] = React.useState('');
  const [bio, setBio] = React.useState('');
  const [avatarUrl, setAvatarUrl] = React.useState('');
  const [coverUrl, setCoverUrl] = React.useState('');
  const [country, setCountry] = React.useState('');
  const [region, setRegion] = React.useState('');
  const [city, setCity] = React.useState('');
  const [gpsLat, setGpsLat] = React.useState('');
  const [gpsLng, setGpsLng] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [socialLinks, setSocialLinks] = React.useState({
    twitter: '',
    linkedin: '',
    facebook: '',
    instagram: '',
    youtube: '',
  });
  const [businessCategory, setBusinessCategory] = React.useState('');
  const [yearsExperience, setYearsExperience] = React.useState('');
  const [certifications, setCertifications] = React.useState<
    { name: string; issuer: string; year: string }[]
  >([{ name: '', issuer: '', year: '' }]);
  const [productsServices, setProductsServices] = React.useState<string[]>([
    '',
  ]);
  const [gallery, setGallery] = React.useState<string[]>(['']);
  const [isAvailable, setIsAvailable] = React.useState(true);

  React.useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.replace('/auth/sign-in');
        return;
      }
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();
      const p = data as Profile | null;
      setProfile(p);
      if (p) {
        setFullName(p.full_name || '');
        setCompanyName(p.company_name || '');
        setBio(p.bio || '');
        setAvatarUrl(p.avatar_url || '');
        setCoverUrl(p.cover_url || '');
        setCountry(p.country || '');
        setRegion(p.region || '');
        setCity(p.city || '');
        setGpsLat(p.gps_lat?.toString() || '');
        setGpsLng(p.gps_lng?.toString() || '');
        setPhone(p.phone || '');
        setWebsite(p.website || '');
        setSocialLinks({
          twitter: p.social_links?.twitter || '',
          linkedin: p.social_links?.linkedin || '',
          facebook: p.social_links?.facebook || '',
          instagram: p.social_links?.instagram || '',
          youtube: p.social_links?.youtube || '',
        });
        setBusinessCategory(p.business_category || '');
        setYearsExperience(
          p.years_experience ? p.years_experience.toString() : ''
        );
        setCertifications(
          p.certifications?.length
            ? p.certifications
            : [{ name: '', issuer: '', year: '' }]
        );
        setProductsServices(
          p.products_services?.length ? p.products_services : ['']
        );
        setGallery(p.gallery?.length ? p.gallery : ['']);
        setIsAvailable(p.is_available);
      }
      setLoading(false);
    })();
  }, [supabase, router]);

  const accountType = profile
    ? ACCOUNT_TYPES.find((t) => t.value === profile.account_type)
    : null;

  async function saveStep(currentStep: number, advance: boolean) {
    if (!profile) return;
    setSaving(true);

    const update: Partial<Profile> = {
      full_name: fullName,
      company_name: companyName,
      bio,
      avatar_url: avatarUrl,
      cover_url: coverUrl,
      country,
      region,
      city,
      gps_lat: gpsLat ? parseFloat(gpsLat) : null,
      gps_lng: gpsLng ? parseFloat(gpsLng) : null,
      phone,
      website,
      social_links: socialLinks,
      business_category: businessCategory,
      years_experience: yearsExperience ? parseInt(yearsExperience, 10) : 0,
      certifications: certifications.filter((c) => c.name),
      products_services: productsServices.filter((p) => p.trim()),
      gallery: gallery.filter((g) => g.trim()),
      is_available: isAvailable,
      onboarding_step: currentStep,
    };

    const { error } = await supabase
      .from('profiles')
      .update(update)
      .eq('id', profile.id);

    setSaving(false);
    if (error) return;

    if (advance) {
      if (currentStep < STEPS.length - 1) {
        setStep(currentStep + 1);
      } else {
        // final — mark complete
        setSaving(true);
        await supabase
          .from('profiles')
          .update({ onboarding_completed: true })
          .eq('id', profile.id);
        setSaving(false);
        router.replace('/dashboard');
        router.refresh();
      }
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50/40 to-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="container-max section-pad flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow">
              <Sprout className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-bold tracking-tight">
              Kisalu<span className="text-brand-600">'</span>Tech
            </span>
          </Link>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-sm text-muted-foreground">
              Step {step + 1} of {STEPS.length}
            </span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={async () => {
              await supabase.auth.signOut();
              router.replace('/');
              router.refresh();
            }}
          >
            Skip for now
          </Button>
        </div>
      </header>

      <div className="container-max section-pad py-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Stepper sidebar */}
          <aside className="lg:col-span-4 xl:col-span-3">
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {accountType?.label ?? 'Welcome'}
              </span>
              <h1 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-foreground">
                Complete your profile
              </h1>
              <p className="mt-1.5 text-sm text-muted-foreground">
                A complete profile builds trust and helps buyers find you faster.
              </p>
            </div>

            <ol className="space-y-1">
              {STEPS.map((s, i) => {
                const Icon = s.icon;
                const active = i === step;
                const done = i < step;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => i < step && setStep(i)}
                      disabled={i > step}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                        active
                          ? 'bg-brand-50 text-brand-800'
                          : done
                            ? 'text-foreground hover:bg-accent'
                            : 'text-muted-foreground',
                        i > step && 'cursor-not-allowed'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold',
                          active
                            ? 'bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow'
                            : done
                              ? 'bg-brand-100 text-brand-700'
                              : 'bg-muted text-muted-foreground'
                        )}
                      >
                        {done ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Icon className="h-4 w-4" />
                        )}
                      </span>
                      <span className="text-sm font-medium">{s.label}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </aside>

          {/* Step content */}
          <main className="lg:col-span-8 xl:col-span-9">
            <div className="rounded-3xl border border-border/60 bg-card p-6 shadow-soft sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >
                  {step === 0 && (
                    <StepBasics
                      fullName={fullName}
                      setFullName={setFullName}
                      companyName={companyName}
                      setCompanyName={setCompanyName}
                      bio={bio}
                      setBio={setBio}
                      avatarUrl={avatarUrl}
                      setAvatarUrl={setAvatarUrl}
                      coverUrl={coverUrl}
                      setCoverUrl={setCoverUrl}
                    />
                  )}
                  {step === 1 && (
                    <StepLocation
                      country={country}
                      setCountry={setCountry}
                      region={region}
                      setRegion={setRegion}
                      city={city}
                      setCity={setCity}
                      gpsLat={gpsLat}
                      setGpsLat={setGpsLat}
                      gpsLng={gpsLng}
                      setGpsLng={setGpsLng}
                    />
                  )}
                  {step === 2 && (
                    <StepContact
                      phone={phone}
                      setPhone={setPhone}
                      website={website}
                      setWebsite={setWebsite}
                      socialLinks={socialLinks}
                      setSocialLinks={setSocialLinks}
                    />
                  )}
                  {step === 3 && (
                    <StepBusiness
                      businessCategory={businessCategory}
                      setBusinessCategory={setBusinessCategory}
                      yearsExperience={yearsExperience}
                      setYearsExperience={setYearsExperience}
                      productsServices={productsServices}
                      setProductsServices={setProductsServices}
                      isAvailable={isAvailable}
                      setIsAvailable={setIsAvailable}
                    />
                  )}
                  {step === 4 && (
                    <StepCertifications
                      certifications={certifications}
                      setCertifications={setCertifications}
                    />
                  )}
                  {step === 5 && (
                    <StepGallery gallery={gallery} setGallery={setGallery} />
                  )}
                  {step === 6 && (
                    <StepReview
                      profile={profile}
                      fullName={fullName}
                      companyName={companyName}
                      bio={bio}
                      country={country}
                      city={city}
                      phone={phone}
                      businessCategory={businessCategory}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="mt-8 flex items-center justify-between border-t border-border/60 pt-6">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={step === 0 || saving}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="button"
                  disabled={saving}
                  onClick={() => saveStep(step, true)}
                  className="group bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                >
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : step === STEPS.length - 1 ? (
                    <>
                      Finish
                      <Check className="ml-2 h-4 w-4" />
                    </>
                  ) : (
                    <>
                      Continue
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

/* ---------- Step components ---------- */

function StepField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

function StepBasics({
  fullName,
  setFullName,
  companyName,
  setCompanyName,
  bio,
  setBio,
  avatarUrl,
  setAvatarUrl,
  coverUrl,
  setCoverUrl,
}: {
  fullName: string;
  setFullName: (v: string) => void;
  companyName: string;
  setCompanyName: (v: string) => void;
  bio: string;
  setBio: (v: string) => void;
  avatarUrl: string;
  setAvatarUrl: (v: string) => void;
  coverUrl: string;
  setCoverUrl: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          The basics
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us who you are. This is what buyers and partners will see first.
        </p>
      </div>

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex flex-col items-center gap-3">
          <div className="relative h-24 w-24 overflow-hidden rounded-2xl border border-border bg-muted">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt="Avatar"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                <User className="h-8 w-8" />
              </div>
            )}
          </div>
          <Input
            placeholder="Photo URL"
            value={avatarUrl}
            onChange={(e) => setAvatarUrl(e.target.value)}
            className="h-9 w-40 text-xs"
          />
        </div>
        <div className="flex-1 space-y-4">
          <StepField label="Full name">
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Amara Diallo"
            />
          </StepField>
          <StepField label="Company or farm name">
            <Input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Diallo Cassava Cooperative"
            />
          </StepField>
        </div>
      </div>

      <StepField label="Short biography">
        <Textarea
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          placeholder="Tell buyers about your farm, your story and what you grow..."
          rows={4}
        />
      </StepField>

      <StepField label="Cover image URL">
        <Input
          value={coverUrl}
          onChange={(e) => setCoverUrl(e.target.value)}
          placeholder="https://..."
        />
      </StepField>
    </div>
  );
}

function StepLocation({
  country,
  setCountry,
  region,
  setRegion,
  city,
  setCity,
  gpsLat,
  setGpsLat,
  gpsLng,
  setGpsLng,
}: {
  country: string;
  setCountry: (v: string) => void;
  region: string;
  setRegion: (v: string) => void;
  city: string;
  setCity: (v: string) => void;
  gpsLat: string;
  setGpsLat: (v: string) => void;
  gpsLng: string;
  setGpsLng: (v: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Where are you based?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your location helps buyers find nearby produce and plan logistics.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StepField label="Country">
          <Select value={country} onValueChange={setCountry}>
            <SelectTrigger>
              <SelectValue placeholder="Select country" />
            </SelectTrigger>
            <SelectContent>
              {COUNTRIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </StepField>
        <StepField label="Province / Region">
          <Input
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            placeholder="Kano State"
          />
        </StepField>
        <StepField label="City">
          <Input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Kano"
          />
        </StepField>
        <div className="grid grid-cols-2 gap-4">
          <StepField label="GPS Latitude">
            <Input
              value={gpsLat}
              onChange={(e) => setGpsLat(e.target.value)}
              placeholder="12.0022"
              inputMode="decimal"
            />
          </StepField>
          <StepField label="GPS Longitude">
            <Input
              value={gpsLng}
              onChange={(e) => setGpsLng(e.target.value)}
              placeholder="8.5920"
              inputMode="decimal"
            />
          </StepField>
        </div>
      </div>
    </div>
  );
}

function StepContact({
  phone,
  setPhone,
  website,
  setWebsite,
  socialLinks,
  setSocialLinks,
}: {
  phone: string;
  setPhone: (v: string) => void;
  website: string;
  setWebsite: (v: string) => void;
  socialLinks: {
    twitter: string;
    linkedin: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  setSocialLinks: (v: {
    twitter: string;
    linkedin: string;
    facebook: string;
    instagram: string;
    youtube: string;
  }) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          How can members reach you?
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add contact details so buyers and partners can connect.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StepField label="Phone number">
          <Input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+234 80 1234 5678"
            inputMode="tel"
          />
        </StepField>
        <StepField label="Website">
          <Input
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://yourfarm.com"
          />
        </StepField>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {(['twitter', 'linkedin', 'facebook', 'instagram', 'youtube'] as const).map(
          (key) => (
            <StepField key={key} label={key[0].toUpperCase() + key.slice(1)}>
              <Input
                value={socialLinks[key] || ''}
                onChange={(e) =>
                  setSocialLinks({ ...socialLinks, [key]: e.target.value })
                }
                placeholder={`https://${key}.com/...`}
              />
            </StepField>
          )
        )}
      </div>
    </div>
  );
}

function StepBusiness({
  businessCategory,
  setBusinessCategory,
  yearsExperience,
  setYearsExperience,
  productsServices,
  setProductsServices,
  isAvailable,
  setIsAvailable,
}: {
  businessCategory: string;
  setBusinessCategory: (v: string) => void;
  yearsExperience: string;
  setYearsExperience: (v: string) => void;
  productsServices: string[];
  setProductsServices: (v: string[]) => void;
  isAvailable: boolean;
  setIsAvailable: (v: boolean) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Your business
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Describe what you do so the right partners find you.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StepField label="Business category">
          <Input
            value={businessCategory}
            onChange={(e) => setBusinessCategory(e.target.value)}
            placeholder="e.g. Root crops, Logistics, Agronomy"
          />
        </StepField>
        <StepField label="Years of experience">
          <Input
            value={yearsExperience}
            onChange={(e) => setYearsExperience(e.target.value)}
            placeholder="e.g. 12"
            inputMode="numeric"
          />
        </StepField>
      </div>

      <div>
        <Label>Products or services</Label>
        <p className="mb-2 text-xs text-muted-foreground">
          List what you sell or offer. One per field.
        </p>
        <div className="space-y-2">
          {productsServices.map((p, i) => (
            <div key={i} className="flex gap-2">
              <Input
                value={p}
                onChange={(e) => {
                  const next = [...productsServices];
                  next[i] = e.target.value;
                  setProductsServices(next);
                }}
                placeholder={`Product or service #${i + 1}`}
              />
              {productsServices.length > 1 && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setProductsServices(
                      productsServices.filter((_, idx) => idx !== i)
                    )
                  }
                >
                  ×
                </Button>
              )}
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2"
          onClick={() => setProductsServices([...productsServices, ''])}
        >
          + Add another
        </Button>
      </div>

      <label className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 px-4 py-3">
        <input
          type="checkbox"
          checked={isAvailable}
          onChange={(e) => setIsAvailable(e.target.checked)}
          className="h-4 w-4 rounded border-border text-brand-600 focus:ring-brand-500"
        />
        <span className="text-sm font-medium text-foreground">
          I am currently available for new orders and partnerships
        </span>
      </label>
    </div>
  );
}

function StepCertifications({
  certifications,
  setCertifications,
}: {
  certifications: { name: string; issuer: string; year: string }[];
  setCertifications: (
    v: { name: string; issuer: string; year: string }[]
  ) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Certifications
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add organic, fair-trade, export or quality certifications to build
          trust.
        </p>
      </div>
      <div className="space-y-4">
        {certifications.map((c, i) => (
          <div
            key={i}
            className="rounded-2xl border border-border bg-secondary/30 p-4"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Input
                value={c.name}
                onChange={(e) => {
                  const next = [...certifications];
                  next[i] = { ...c, name: e.target.value };
                  setCertifications(next);
                }}
                placeholder="Certification name"
              />
              <Input
                value={c.issuer}
                onChange={(e) => {
                  const next = [...certifications];
                  next[i] = { ...c, issuer: e.target.value };
                  setCertifications(next);
                }}
                placeholder="Issuing body"
              />
              <Input
                value={c.year}
                onChange={(e) => {
                  const next = [...certifications];
                  next[i] = { ...c, year: e.target.value };
                  setCertifications(next);
                }}
                placeholder="Year"
                inputMode="numeric"
              />
            </div>
            {certifications.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="mt-2 text-destructive hover:text-destructive"
                onClick={() =>
                  setCertifications(
                    certifications.filter((_, idx) => idx !== i)
                  )
                }
              >
                Remove
              </Button>
            )}
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() =>
          setCertifications([
            ...certifications,
            { name: '', issuer: '', year: '' },
          ])
        }
      >
        + Add certification
      </Button>
    </div>
  );
}

function StepGallery({
  gallery,
  setGallery,
}: {
  gallery: string[];
  setGallery: (v: string[]) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Gallery
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Add photos of your farm, products or operations. Paste image URLs.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {gallery.map((g, i) => (
          <div key={i} className="space-y-2">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-muted">
              {g ? (
                <img
                  src={g}
                  alt={`Gallery ${i + 1}`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                  <ImageIcon className="h-8 w-8" />
                </div>
              )}
            </div>
            <Input
              value={g}
              onChange={(e) => {
                const next = [...gallery];
                next[i] = e.target.value;
                setGallery(next);
              }}
              placeholder="Image URL"
              className="text-xs"
            />
          </div>
        ))}
      </div>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setGallery([...gallery, ''])}
      >
        + Add image
      </Button>
    </div>
  );
}

function StepReview({
  profile,
  fullName,
  companyName,
  bio,
  country,
  city,
  phone,
  businessCategory,
}: {
  profile: Profile | null;
  fullName: string;
  companyName: string;
  bio: string;
  country: string;
  city: string;
  phone: string;
  businessCategory: string;
}) {
  const accountType = profile
    ? ACCOUNT_TYPES.find((t) => t.value === profile.account_type)
    : null;
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-bold text-foreground">
          Review &amp; finish
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Make sure everything looks right. You can edit any of this later from
          your profile.
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-secondary/30 p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
            {(() => {
              const Icon = accountType?.icon ?? User;
              return <Icon className="h-6 w-6" />;
            })()}
          </span>
          <div>
            <p className="font-display text-lg font-bold text-foreground">
              {fullName || 'Your name'}
            </p>
            <p className="text-sm text-muted-foreground">
              {accountType?.label}
              {companyName ? ` · ${companyName}` : ''}
            </p>
          </div>
        </div>
        <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Location
            </dt>
            <dd className="mt-0.5 text-foreground">
              {[city, country].filter(Boolean).join(', ') || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Phone
            </dt>
            <dd className="mt-0.5 text-foreground">{phone || '—'}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Business category
            </dt>
            <dd className="mt-0.5 text-foreground">
              {businessCategory || '—'}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Bio
            </dt>
            <dd className="mt-0.5 line-clamp-2 text-foreground">
              {bio || '—'}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
