import { CTA } from '@/components/home/cta';
import { ProjectGrid } from '@/components/portfolio/project-grid';
import { SectionHeader } from '@/components/ui/section-header';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Portfolio | DevCraft Studios',
  description:
    'Explore our portfolio of web development projects including frontend, backend, and full-stack solutions.',
};

export default function PortfolioPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-muted/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Our Work
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Explore our portfolio of projects that demonstrate our expertise
              and creativity.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Featured Projects"
            subtitle="Browse our collection of work across various industries and technologies."
            centered
          />

          <ProjectGrid />
        </div>
      </section>

      <CTA />
    </>
  );
}
