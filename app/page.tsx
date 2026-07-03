import { Navbar } from '@/components/site/navbar';
import { Hero } from '@/components/site/hero';
import { Stats } from '@/components/site/stats';
import { Partners } from '@/components/site/partners';
import { Categories } from '@/components/site/categories';
import { ValueChain } from '@/components/site/value-chain';
import { Testimonials } from '@/components/site/testimonials';
import { Faq } from '@/components/site/faq';
import { Cta } from '@/components/site/cta';
import { Footer } from '@/components/site/footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Partners />
        <Categories />
        <ValueChain />
        <Testimonials />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
