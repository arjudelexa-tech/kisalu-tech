import { MarketplaceProvider } from '@/components/providers/marketplace-provider';

export default function MarketplaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <MarketplaceProvider>{children}</MarketplaceProvider>;
}
