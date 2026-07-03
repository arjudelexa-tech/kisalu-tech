'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Save,
  Send,
  ImagePlus,
  X,
  CheckCircle2,
  Trash2,
} from 'lucide-react';

import { useMarketplace } from '@/components/providers/marketplace-provider';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  PRODUCT_CATEGORIES,
  PRODUCT_UNITS,
  getSubcategories,
} from '@/lib/marketplace-types';
import { COUNTRIES } from '@/lib/auth-types';
import { SAMPLE_DRAFTS } from '@/lib/marketplace-data';
import { cn } from '@/lib/utils';

const CURRENCIES = [
  { value: 'NGN', label: 'Nigerian Naira (₦)' },
  { value: 'GHS', label: 'Ghanaian Cedi (₵)' },
  { value: 'KES', label: 'Kenyan Shilling (KSh)' },
  { value: 'USD', label: 'US Dollar ($)' },
  { value: 'ZAR', label: 'South African Rand (R)' },
];

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const { products } = useMarketplace();

  const product =
    products.find((p) => p.id === params.id) ??
    SAMPLE_DRAFTS.find((p) => p.id === params.id);

  const [category, setCategory] = React.useState(product?.category ?? '');
  const [subcategory, setSubcategory] = React.useState(product?.subcategory ?? '');
  const [currency, setCurrency] = React.useState(product?.currency ?? 'NGN');
  const [unit, setUnit] = React.useState(product?.unit ?? 'kg');
  const [country, setCountry] = React.useState(product?.location.country ?? '');
  const [productType, setProductType] = React.useState<'organic' | 'conventional'>(
    product?.product_type ?? 'conventional'
  );
  const [images, setImages] = React.useState<string[]>(product?.images ?? []);
  const [imageUrl, setImageUrl] = React.useState('');
  const [saveDraft, setSaveDraft] = React.useState(product?.status === 'draft');
  const [submitted, setSubmitted] = React.useState(false);

  const subcategories = category ? getSubcategories(category) : [];

  function addImage() {
    const url = imageUrl.trim();
    if (url && images.length < 6) {
      setImages((prev) => [...prev, url]);
      setImageUrl('');
    }
  }

  function removeImage(idx: number) {
    setImages((prev) => prev.filter((_, i) => i !== idx));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-2xl">
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <h2 className="font-display text-xl font-bold text-foreground">
            Product not found
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            This product may have been deleted.
          </p>
          <Button asChild className="mt-5 bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow">
            <Link href="/dashboard/products">Back to products</Link>
          </Button>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="flex flex-col items-center justify-center py-16 text-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <CheckCircle2 className="h-8 w-8" />
            </span>
            <h2 className="mt-5 font-display text-2xl font-extrabold text-foreground">
              {saveDraft ? 'Draft updated' : 'Product updated'}
            </h2>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              {saveDraft
                ? 'Your draft changes have been saved.'
                : 'Your product has been updated and is live on the marketplace.'}
            </p>
            <div className="mt-6 flex gap-3">
              <Button asChild variant="outline">
                <Link href="/dashboard/products">Back to products</Link>
              </Button>
              <Button
                asChild
                className="bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow"
              >
                <Link href={`/marketplace/${product.id}`}>View product</Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/dashboard/products"
          className="mb-3 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to products
        </Link>
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Edit product
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Update your listing details.
            </p>
          </div>
          <Button
            variant="ghost"
            className="text-destructive hover:bg-destructive/5 hover:text-destructive"
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic info */}
        <Card className="p-6">
          <SectionTitle
            number={1}
            title="Basic information"
            description="Tell buyers what you are selling."
          />
          <div className="mt-5 space-y-4">
            <div>
              <Label htmlFor="title">Product title *</Label>
              <Input
                id="title"
                defaultValue={product.title}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                defaultValue={product.description}
                className="mt-1.5 min-h-[100px]"
                required
              />
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label>Category *</Label>
                <Select value={category} onValueChange={setCategory} required>
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {PRODUCT_CATEGORIES.map((c) => (
                      <SelectItem key={c.value} value={c.value}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Subcategory *</Label>
                <Select
                  value={subcategory}
                  onValueChange={setSubcategory}
                  disabled={!category}
                  required
                >
                  <SelectTrigger className="mt-1.5">
                    <SelectValue placeholder={category ? 'Select subcategory' : 'Select category first'} />
                  </SelectTrigger>
                  <SelectContent>
                    {subcategories.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label>Product type *</Label>
              <div className="mt-1.5 flex gap-2">
                <button
                  type="button"
                  onClick={() => setProductType('conventional')}
                  className={cn(
                    'flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all',
                    productType === 'conventional'
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-input text-muted-foreground hover:bg-accent'
                  )}
                >
                  Conventional
                </button>
                <button
                  type="button"
                  onClick={() => setProductType('organic')}
                  className={cn(
                    'flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all',
                    productType === 'organic'
                      ? 'border-brand-500 bg-brand-50 text-brand-700'
                      : 'border-input text-muted-foreground hover:bg-accent'
                  )}
                >
                  Organic
                </button>
              </div>
            </div>
          </div>
        </Card>

        {/* Pricing & quantity */}
        <Card className="p-6">
          <SectionTitle
            number={2}
            title="Pricing & quantity"
            description="Set your price and availability."
          />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="price">Price *</Label>
              <Input
                id="price"
                type="number"
                min={0}
                defaultValue={product.price}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label>Currency *</Label>
              <Select value={currency} onValueChange={setCurrency} required>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CURRENCIES.map((c) => (
                    <SelectItem key={c.value} value={c.value}>
                      {c.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Unit *</Label>
              <Select value={unit} onValueChange={setUnit} required>
                <SelectTrigger className="mt-1.5">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRODUCT_UNITS.map((u) => (
                    <SelectItem key={u} value={u}>
                      {u}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="qty-available">Quantity available *</Label>
              <Input
                id="qty-available"
                type="number"
                min={0}
                defaultValue={product.quantity_available}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="min-order">Minimum order quantity *</Label>
              <Input
                id="min-order"
                type="number"
                min={1}
                defaultValue={product.min_order_quantity}
                className="mt-1.5"
                required
              />
            </div>
          </div>
        </Card>

        {/* Location & dates */}
        <Card className="p-6">
          <SectionTitle
            number={3}
            title="Location & dates"
            description="Where is the product and when was it harvested?"
          />
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label>Country *</Label>
              <Select value={country} onValueChange={setCountry} required>
                <SelectTrigger className="mt-1.5">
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
            </div>
            <div>
              <Label htmlFor="region">Region / State</Label>
              <Input
                id="region"
                defaultValue={product.location.region}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="city">City *</Label>
              <Input
                id="city"
                defaultValue={product.location.city}
                className="mt-1.5"
                required
              />
            </div>
            <div>
              <Label htmlFor="harvest">Harvest date</Label>
              <Input
                id="harvest"
                type="date"
                defaultValue={
                  product.harvest_date
                    ? new Date(product.harvest_date).toISOString().split('T')[0]
                    : ''
                }
                className="mt-1.5"
              />
            </div>
            <div>
              <Label htmlFor="expiration">Expiration date</Label>
              <Input
                id="expiration"
                type="date"
                defaultValue={
                  product.expiration_date
                    ? new Date(product.expiration_date).toISOString().split('T')[0]
                    : ''
                }
                className="mt-1.5"
              />
            </div>
          </div>
        </Card>

        {/* Images */}
        <Card className="p-6">
          <SectionTitle
            number={4}
            title="Product images"
            description="Add up to 6 images. Paste image URLs for now."
          />
          <div className="mt-5 space-y-3">
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {images.map((url, i) => (
                  <div
                    key={i}
                    className="group relative aspect-square overflow-hidden rounded-xl border border-border/60"
                  >
                    <img src={url} alt={`Product ${i + 1}`} className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    {i === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/60 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        Cover
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <Input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="Paste image URL..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addImage();
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                onClick={addImage}
                disabled={images.length >= 6}
                className="shrink-0"
              >
                <ImagePlus className="mr-2 h-4 w-4" />
                Add
              </Button>
            </div>
          </div>
        </Card>

        {/* Submit options */}
        <Card className="p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Save as draft</p>
              <p className="text-xs text-muted-foreground">
                Drafts are not visible on the marketplace until you publish them.
              </p>
            </div>
            <Switch checked={saveDraft} onCheckedChange={setSaveDraft} />
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Button
              type="submit"
              className="flex-1 bg-gradient-to-r from-brand-500 to-brand-700 text-white shadow-glow hover:from-brand-600 hover:to-brand-800"
            >
              {saveDraft ? (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save draft
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Update & publish
                </>
              )}
            </Button>
            <Button asChild variant="outline" className="flex-1 sm:flex-none">
              <Link href="/dashboard/products">Cancel</Link>
            </Button>
          </div>
        </Card>
      </form>
    </div>
  );
}

function SectionTitle({
  number,
  title,
  description,
}: {
  number: number;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-sm font-bold text-brand-700">
        {number}
      </span>
      <div>
        <h2 className="font-display text-base font-bold text-foreground">{title}</h2>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
