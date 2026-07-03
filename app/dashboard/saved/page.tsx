'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Trash2, Loader2, ExternalLink } from 'lucide-react';

import { createClient } from '@/lib/supabase/client';
import type { SavedItem } from '@/lib/auth-types';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function SavedItemsPage() {
  const [items, setItems] = React.useState<SavedItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  const load = React.useCallback(async () => {
    setLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('saved_items')
      .select('*')
      .order('created_at', { ascending: false });
    setItems((data as SavedItem[]) ?? []);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    load();
  }, [load]);

  async function remove(id: string) {
    const supabase = createClient();
    await supabase.from('saved_items').delete().eq('id', id);
    load();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
          Saved items
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Listings and profiles you&apos;ve bookmarked for later.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="h-6 w-6 animate-spin text-brand-600" />
        </div>
      ) : items.length === 0 ? (
        <Card className="flex flex-col items-center justify-center py-16 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Bookmark className="h-7 w-7" />
          </span>
          <p className="mt-4 font-display text-base font-bold text-foreground">
            No saved items yet
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Bookmark listings and profiles to find them here later.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
            >
              <Card className="group flex gap-3 p-3">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                      <Bookmark className="h-6 w-6" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-sm font-bold text-foreground">
                    {item.title}
                  </p>
                  <p className="text-xs capitalize text-muted-foreground">
                    {item.item_type}
                  </p>
                  <div className="mt-2 flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs"
                      asChild
                    >
                      <a href={`#${item.item_id}`}>
                        <ExternalLink className="mr-1 h-3 w-3" />
                        Open
                      </a>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-2 text-xs text-muted-foreground hover:text-destructive"
                      onClick={() => remove(item.id)}
                    >
                      <Trash2 className="mr-1 h-3 w-3" />
                      Remove
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
