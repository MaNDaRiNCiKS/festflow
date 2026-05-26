import { Hero } from '@/components/Hero';
import { TrendingSection } from '@/components/TrendingSection';
import { Categories } from '@/components/Categories';
import { UpcomingSection } from '@/components/UpcomingSection';
import { CTASection } from '@/components/CTASection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrendingSection />
      <Categories />
      <UpcomingSection />
      <CTASection />
    </>
  );
}
