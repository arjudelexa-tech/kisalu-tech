'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  Loader2,
  Save,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Phone,
  Globe,
  Award,
  Briefcase,
  ShieldCheck,
  Clock,
  Image as ImageIcon,
  Plus,
  X,
} from 'lucide-react';

import { useAuth } from '@/components/providers/auth-provider';
import { createClient } from '@/lib/supabase/client';
import {
  ACCOUNT_TYPES,
  COUNTRIES,
  getAccountType,
  type Certification,
} from '@/lib/auth-types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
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

export default function ProfilePage() {
  const { profile, refreshProfile } = useAuth();
  const accountType = profile ? getAccountType(profile.account_type) : null;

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
  const [certifications, setCertifications] = React.useState<Certification[]>(
    []
  );
  const [productsServices, setProductsServices] = React.useState<string[]>([]);
  const [gallery, setGallery] = React.useState<string[]>([]);
  const [isAvailable, setIsAvailable] = React.useState(true);

  const [saving, setSaving] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!profile) return;
    setFullName(profile.full_name || '');
    setCompanyName(profile.company_name || '');
    setBio(profile.bio || '');
    setAvatarUrl(profile.avatar_url || '');
    setCoverUrl(profile.cover_url || '');
    setCountry(profile.country || '');
    setRegion(profile.region || '');
    setCity(profile.city || '');
    setGpsLat(profile.gps_lat?.toString() || '');
    setGpsLng(profile.gps_lng?.toString() || '');
    setPhone(profile.phone || '');
    setWebsite(profile.website || '');
    setSocialLinks({
      twitter: profile.social_links?.twitter || '',
      linkedin: profile.social_links?.linkedin || '',
      facebook: profile.social_links?.facebook || '',
      instagram: profile.social_links?.instagram || '',
      youtube: profile.social_links?.youtube || '',
    });
    setBusinessCategory(profile.business_category || '');
    setYearsExperience(
      profile.years_experience ? profile.years_experience.toString() : ''
    );
    setCertifications(profile.certifications || []);
    setProductsServices(profile.products_services || []);
    setGallery(profile.gallery || []);
    setIsAvailable(profile.is_available);
  }, [profile]);

  async function handleSave() {
    if (!profile) return;
    setSaving(true);
    setError(null);
    setSaved(false);

    const supabase = createClient();
    const { error } = await supabase
      .from('profiles')
      .update({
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
      })
      .eq('id', profile.id);

    setSaving(false);
    if (error) {
      setError(error.message);
      return;
    }
    setSaved(true);
    await refreshProfile();
    setTimeout(() => setSaved(false), 3000);
  }

  if (!profile) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header / cover */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Card className="overflow-hidden">
          <div className="relative h-40 bg-gradient-to-br from-brand-700 to-brand-900 sm:h-48">
            {coverUrl && (
              <img
                src={coverUrl}
                alt="Cover"
                className="h-full w-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 to-transparent" />
          </div>
          <div className="px-6 pb-6">
            <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex items-end gap-4">
                <Avatar className="h-24 w-24 ring-4 ring-card">
                  {avatarUrl ? (
                    <AvatarImage src={avatarUrl} alt={fullName} />
                  ) : null}
                  <AvatarFallback className="bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-bold text-white">
                    {fullName?.[0]?.toUpperCase() ?? 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="pb-1">
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-xl font-extrabold tracking-tight text-foreground">
                      {fullName || 'New member'}
                    </h1>
                    {profile.is_verified ? (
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
                  <p className="text-sm text-muted-foreground">
                    {accountType?.label}
                    {companyName ? ` · ${companyName}` : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {saved && (
                  <span className="flex items-center gap-1.5 text-sm font-medium text-brand-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Saved
                  </span>
                )}
                <Button
                  onClick={handleSave}
                  disabled={saving}
                  className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
                >
                  {saving ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="mr-2 h-4 w-4" />
                  )}
                  Save changes
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Account type (read-only) */}
      <Card className="p-6">
        <h2 className="font-display text-lg font-bold text-foreground">
          Account type
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Your account type was chosen at registration. Contact support to
          change it.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ACCOUNT_TYPES.map((t) => {
            const Icon = t.icon;
            const active = t.value === profile.account_type;
            return (
              <div
                key={t.value}
                className={cn(
                  'flex items-center gap-2 rounded-xl border px-3 py-2 text-sm',
                  active
                    ? 'border-brand-500 bg-brand-50 text-brand-800'
                    : 'border-border bg-secondary/30 text-muted-foreground'
                )}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Basics */}
      <Card className="p-6">
        <h2 className="font-display text-lg font-bold text-foreground">
          Basic information
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <Input value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </Field>
          <Field label="Company / farm name">
            <Input
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
          </Field>
          <Field label="Profile photo URL" className="sm:col-span-2">
            <Input
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://..."
            />
          </Field>
          <Field label="Cover image URL" className="sm:col-span-2">
            <Input
              value={coverUrl}
              onChange={(e) => setCoverUrl(e.target.value)}
              placeholder="https://..."
            />
          </Field>
          <Field label="Short biography" className="sm:col-span-2">
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              placeholder="Tell buyers about your farm, your story and what you grow..."
            />
          </Field>
        </div>
      </Card>

      {/* Location */}
      <Card className="p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <MapPin className="h-5 w-5 text-brand-600" />
          Location
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Country">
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
          </Field>
          <Field label="Province / Region">
            <Input value={region} onChange={(e) => setRegion(e.target.value)} />
          </Field>
          <Field label="City">
            <Input value={city} onChange={(e) => setCity(e.target.value)} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="GPS Latitude">
              <Input
                value={gpsLat}
                onChange={(e) => setGpsLat(e.target.value)}
                inputMode="decimal"
              />
            </Field>
            <Field label="GPS Longitude">
              <Input
                value={gpsLng}
                onChange={(e) => setGpsLng(e.target.value)}
                inputMode="decimal"
              />
            </Field>
          </div>
        </div>
      </Card>

      {/* Contact */}
      <Card className="p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <Phone className="h-5 w-5 text-brand-600" />
          Contact &amp; social
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Phone number">
            <Input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
            />
          </Field>
          <Field label="Website">
            <Input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://..."
            />
          </Field>
          {(['twitter', 'linkedin', 'facebook', 'instagram', 'youtube'] as const).map(
            (key) => (
              <Field
                key={key}
                label={key[0].toUpperCase() + key.slice(1)}
              >
                <Input
                  value={socialLinks[key] || ''}
                  onChange={(e) =>
                    setSocialLinks({ ...socialLinks, [key]: e.target.value })
                  }
                  placeholder={`https://${key}.com/...`}
                />
              </Field>
            )
          )}
        </div>
      </Card>

      {/* Business */}
      <Card className="p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <Briefcase className="h-5 w-5 text-brand-600" />
          Business
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Business category">
            <Input
              value={businessCategory}
              onChange={(e) => setBusinessCategory(e.target.value)}
            />
          </Field>
          <Field label="Years of experience">
            <Input
              value={yearsExperience}
              onChange={(e) => setYearsExperience(e.target.value)}
              inputMode="numeric"
            />
          </Field>
        </div>

        <div className="mt-4">
          <Label>Products or services</Label>
          <div className="mt-2 space-y-2">
            {productsServices.map((p, i) => (
              <div key={i} className="flex gap-2">
                <Input
                  value={p}
                  onChange={(e) => {
                    const next = [...productsServices];
                    next[i] = e.target.value;
                    setProductsServices(next);
                  }}
                />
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
                  <X className="h-4 w-4" />
                </Button>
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
            <Plus className="mr-1 h-4 w-4" />
            Add
          </Button>
        </div>

        <label className="mt-4 flex items-center gap-3 rounded-xl border border-border bg-secondary/40 px-4 py-3">
          <input
            type="checkbox"
            checked={isAvailable}
            onChange={(e) => setIsAvailable(e.target.checked)}
            className="h-4 w-4 rounded border-border text-brand-600 focus:ring-brand-500"
          />
          <span className="text-sm font-medium text-foreground">
            Available for new orders and partnerships
          </span>
        </label>
      </Card>

      {/* Certifications */}
      <Card className="p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <Award className="h-5 w-5 text-brand-600" />
          Certifications
        </h2>
        <div className="mt-4 space-y-3">
          {certifications.map((c, i) => (
            <div
              key={i}
              className="rounded-2xl border border-border bg-secondary/30 p-3"
            >
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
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
                <div className="flex gap-2">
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
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() =>
                      setCertifications(
                        certifications.filter((_, idx) => idx !== i)
                      )
                    }
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={() =>
            setCertifications([
              ...certifications,
              { name: '', issuer: '', year: '' },
            ])
          }
        >
          <Plus className="mr-1 h-4 w-4" />
          Add certification
        </Button>
      </Card>

      {/* Gallery */}
      <Card className="p-6">
        <h2 className="flex items-center gap-2 font-display text-lg font-bold text-foreground">
          <ImageIcon className="h-5 w-5 text-brand-600" />
          Gallery
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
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
              <div className="flex gap-1">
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
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    setGallery(gallery.filter((_, idx) => idx !== i))
                  }
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-3"
          onClick={() => setGallery([...gallery, ''])}
        >
          <Plus className="mr-1 h-4 w-4" />
          Add image
        </Button>
      </Card>

      <div className="flex justify-end gap-3 pb-6">
        {saved && (
          <span className="flex items-center gap-1.5 text-sm font-medium text-brand-700">
            <CheckCircle2 className="h-4 w-4" />
            Changes saved
          </span>
        )}
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
        >
          {saving ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Save className="mr-2 h-4 w-4" />
          )}
          Save changes
        </Button>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
  className,
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}
