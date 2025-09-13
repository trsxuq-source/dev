import { CTA } from '@/components/home/cta';
import { FeaturedProjects } from '@/components/home/featured-projects';
import { HeroSlider } from '@/components/home/hero-slider';
import { PartnerLogos } from '@/components/home/partner-logos';
import { ServicesOverview } from '@/components/home/services-overview';
import { Stats } from '@/components/home/stats';
import { Testimonials } from '@/components/home/testimonials';
import { WorkingProcess } from '@/components/home/working-process';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <PartnerLogos />
      <ServicesOverview />
      <WorkingProcess />
      <Stats />
      <FeaturedProjects />
      <Testimonials />
      <CTA />
    </>
  );
}
