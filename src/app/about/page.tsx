import { MissionSection } from '@/components/about/mission-section';
import { TeamSection } from '@/components/about/team-section';
import { CTA } from '@/components/home/cta';
import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'About Us | DevCraft Studios',
  description: 'Learn about our team, mission, and values at DevCraft Studios.',
};

export default function AboutPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-muted/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              About DevCraft Studios
            </h1>
            <div className="mt-6 text-lg leading-8 text-muted-foreground max-w-xl">
              <p>
                We're a team of passionate web developers and designers creating
                innovative digital solutions since 2017.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            <div className="relative aspect-square overflow-hidden rounded-2xl lg:order-last">
              <Image
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
                alt="The DevCraft team collaborating"
                fill
                sizes="(min-width: 1024px) 32rem, (min-width: 768px) 100vw, 100vw"
                className="object-cover"
              />
            </div>

            <div>
              <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
              <div className="mt-6 space-y-4 text-lg text-muted-foreground">
                <p>
                  DevCraft Studios began when a group of six developers, united
                  by their passion for creating exceptional digital experiences,
                  decided to form their own agency.
                </p>
                <p>
                  What started as a small team working on freelance projects has
                  grown into a respected web development agency serving clients
                  across various industries. Our journey has been defined by a
                  commitment to quality, innovation, and client satisfaction.
                </p>
                <p>
                  Today, we continue to push the boundaries of what's possible
                  in web development, staying at the forefront of emerging
                  technologies and design trends to deliver solutions that not
                  only meet but exceed our clients' expectations.
                </p>
                <p>
                  Our strength lies in our diverse team, bringing together
                  expertise in frontend and backend development, UI/UX design,
                  project management, and DevOps to create cohesive,
                  high-performing web solutions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MissionSection />
      <TeamSection />
      <CTA />
    </>
  );
}
