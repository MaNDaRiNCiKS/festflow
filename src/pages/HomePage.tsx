import { HeroBento } from '@/features/home/HeroBento';
import { ArtistsMarquee } from '@/features/home/ArtistsMarquee';
import { TrendingSection } from '@/features/home/TrendingSection';
import { GenresSection } from '@/features/home/GenresSection';
import { UpcomingSection } from '@/features/home/UpcomingSection';
import { HowItWorks } from '@/features/home/HowItWorks';

export default function HomePage() {
  return (
    <>
      <HeroBento />
      <ArtistsMarquee />
      <TrendingSection />
      <GenresSection />
      <UpcomingSection />
      <HowItWorks />
    </>
  );
}
