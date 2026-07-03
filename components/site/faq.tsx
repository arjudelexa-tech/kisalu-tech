'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Mail } from 'lucide-react';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { faqs } from '@/lib/site-data';

export function Faq() {
  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="container-max section-pad">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
              <HelpCircle className="h-3.5 w-3.5" />
              Frequently asked
            </span>
            <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Questions, answered
              <span className="text-gradient-brand"> clearly</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Everything you need to know about joining, selling and buying on
              Kisalu&apos;Tech. Can&apos;t find what you&apos;re looking for?
              Our team is one message away.
            </p>
            <div className="mt-7">
              <Button
                asChild
                variant="outline"
                className="group rounded-full border-brand-200 text-brand-700 hover:bg-brand-50 hover:text-brand-700"
              >
                <a href="#contact">
                  <Mail className="mr-2 h-4 w-4" />
                  Talk to our team
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-border/60 bg-card p-2 shadow-soft sm:p-4">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, i) => (
                  <AccordionItem
                    key={faq.question}
                    value={`item-${i}`}
                    className="border-border/60 px-4 last:border-b-0 sm:px-6"
                  >
                    <AccordionTrigger className="py-5 text-left font-display text-base font-semibold text-foreground hover:no-underline sm:text-lg">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
