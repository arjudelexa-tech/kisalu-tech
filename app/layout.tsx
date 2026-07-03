import './globals.css';
import type { Metadata } from 'next';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { AuthProvider } from '@/components/providers/auth-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
});

const siteUrl = 'https://kisalutech.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kisalu'Tech — Connecting Agriculture. Growing Opportunities.",
    template: "%s · Kisalu'Tech",
  },
  description:
    "Kisalu'Tech connects farmers, seed suppliers, processors, transporters and buyers across Africa on one intelligent agricultural value-chain platform. Discover, trade, and grow.",
  keywords: [
    'African agriculture',
    'agricultural marketplace',
    'farmers platform',
    'seed suppliers',
    'food processors',
    'agricultural value chain',
    'Kisalu Tech',
    'agritech Africa',
    'wholesale produce',
    'agricultural exports',
  ],
  authors: [{ name: "Kisalu'Tech" }],
  creator: "Kisalu'Tech",
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: "Kisalu'Tech",
    title: "Kisalu'Tech — Connecting Agriculture. Growing Opportunities.",
    description:
      "The intelligent platform connecting Africa's agricultural value chain — from farmers to exporters — on one trusted network.",
    images: [
      {
        url: 'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
        alt: "Kisalu'Tech agricultural marketplace",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Kisalu'Tech — Connecting Agriculture. Growing Opportunities.",
    description:
      "The intelligent platform connecting Africa's agricultural value chain — from farmers to exporters.",
    images: [
      'https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg?auto=compress&cs=tinysrgb&w=1200&h=630&fit=crop',
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  category: 'agriculture',
  themeColor: '#16A34A',
  viewport: {
    width: 'device-width',
    initialScale: 1,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: "Kisalu'Tech",
  url: siteUrl,
  description:
    "Connecting Africa's agricultural value chain on one intelligent platform.",
  areaServed: 'Africa',
  knowsAbout: [
    'Agricultural marketplace',
    'Agricultural value chain',
    'Agritech',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
