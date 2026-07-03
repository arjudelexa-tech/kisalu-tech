'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, Play } from 'lucide-react';

import { cn } from '@/lib/utils';

export function ProductGallery({
  images,
  videos = [],
}: {
  images: string[];
  videos?: string[];
}) {
  const [active, setActive] = React.useState(0);
  const [zoomed, setZoomed] = React.useState(false);
  const media = [...images, ...videos];
  const total = media.length;

  const next = () => setActive((a) => (a + 1) % total);
  const prev = () => setActive((a) => (a - 1 + total) % total);

  const isVideo = active >= images.length;

  return (
    <div className="space-y-3">
      {/* Main */}
      <div className="relative aspect-square overflow-hidden rounded-3xl border border-border/60 bg-muted">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {isVideo ? (
              <div className="flex h-full w-full items-center justify-center bg-black">
                <div className="text-center text-white/80">
                  <Play className="mx-auto h-12 w-12" />
                  <p className="mt-2 text-sm">Video preview</p>
                </div>
              </div>
            ) : (
              <img
                src={media[active]}
                alt={`Product image ${active + 1}`}
                className="h-full w-full object-cover"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <button
              onClick={prev}
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-all hover:scale-110 hover:bg-white"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={next}
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-all hover:scale-110 hover:bg-white"
              aria-label="Next image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <button
          onClick={() => setZoomed(true)}
          className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-foreground backdrop-blur-md transition-all hover:scale-110 hover:bg-white"
          aria-label="Zoom image"
        >
          <Expand className="h-4 w-4" />
        </button>

        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-md">
          {active + 1} / {total}
        </span>
      </div>

      {/* Thumbnails */}
      {total > 1 && (
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
          {media.map((m, i) => {
            const isVid = i >= images.length;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  'relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all',
                  active === i
                    ? 'border-brand-500 ring-2 ring-brand-500/20'
                    : 'border-transparent opacity-70 hover:opacity-100'
                )}
              >
                <img
                  src={m}
                  alt={`Thumbnail ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                {isVid && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/40">
                    <Play className="h-4 w-4 text-white" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {zoomed && !isVideo && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-6"
          onClick={() => setZoomed(false)}
        >
          <img
            src={media[active]}
            alt="Zoomed product"
            className="max-h-full max-w-full rounded-2xl object-contain"
          />
          <button
            onClick={() => setZoomed(false)}
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
            aria-label="Close zoom"
          >
            <Expand className="h-5 w-5 rotate-45" />
          </button>
        </div>
      )}
    </div>
  );
}
