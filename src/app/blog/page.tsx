import { BlogGrid } from '@/components/blog/blog-grid';
import { CTA } from '@/components/home/cta';
import { SectionHeader } from '@/components/ui/section-header';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | DevCraft Studios',
  description:
    'Read our latest insights and articles about web development, design, and technology.',
};

export default function BlogPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-muted/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Our Blog
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Insights, tutorials, and updates from our team of web development
              experts.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="Latest Articles"
            subtitle="Stay up to date with the latest trends and technologies in web development."
            centered
          />

          <BlogGrid />
        </div>
      </section>

      <CTA />
    </>
  );
}
