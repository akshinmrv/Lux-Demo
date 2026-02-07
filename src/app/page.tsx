import { HeroSection } from '@/components/layout/HeroSection';
import { FeaturedProducts } from '@/components/layout/FeaturedProducts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="relative">
        <HeroSection />
        <FeaturedProducts />
      </main>
      <Footer />
    </>
  );
}
