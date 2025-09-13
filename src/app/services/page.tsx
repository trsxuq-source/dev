import { CTA } from '@/components/home/cta';
import { ServiceDetail } from '@/components/services/service-detail';
import { SectionHeader } from '@/components/ui/section-header';
import { Code, Database, Layout, LineChart, Settings, Zap } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Services | DevCraft Studios',
  description:
    'Explore our web development services including frontend, backend, UI/UX design, and more.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-muted/50" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              Our Services
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              Comprehensive web development solutions tailored to your unique
              business needs.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeader
            title="What we offer"
            subtitle="Our team specializes in a range of web development services to help your business succeed online."
            centered
          />
        </div>
      </section>

      <ServiceDetail
        id="frontend"
        title="Frontend Development"
        description="We build modern, responsive user interfaces that provide exceptional user experiences across all devices. Our frontend development services focus on creating fast, accessible, and visually appealing websites that engage your users and drive conversions."
        features={[
          'Responsive design that works on all devices',
          'Modern frameworks including React and Next.js',
          'Performance optimization for fast loading speeds',
          'Accessibility compliance',
          'Interactive UI elements and animations',
        ]}
        imageSrc="https://images.pexels.com/photos/92904/pexels-photo-92904.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="Frontend development screenshot"
        icon={<Layout className="h-4 w-4" />}
        direction="ltr"
      />

      <ServiceDetail
        id="backend"
        title="Backend Development"
        description="We develop robust server-side applications that power your digital products. Our backend solutions ensure data integrity, security, and scalability to support your growing business needs."
        features={[
          'Scalable API development',
          'Database design and optimization',
          'Authentication and authorization systems',
          'Serverless architecture',
          'Cloud infrastructure setup and management',
        ]}
        imageSrc="https://images.pexels.com/photos/1181467/pexels-photo-1181467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="Backend development illustration"
        icon={<Database className="h-4 w-4" />}
        direction="rtl"
      />

      <ServiceDetail
        id="fullstack"
        title="Full-Stack Solutions"
        description="Our end-to-end web application development services combine frontend and backend expertise to create complete digital solutions. We handle every aspect of development from concept to deployment."
        features={[
          'Comprehensive web application development',
          'Seamless integration between frontend and backend',
          'Testing and quality assurance',
          'Deployment and DevOps',
          'Ongoing maintenance and support',
        ]}
        imageSrc="https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="Full-stack development illustration"
        icon={<Code className="h-4 w-4" />}
        direction="ltr"
      />

      <ServiceDetail
        id="design"
        title="UI/UX Design"
        description="We create intuitive and visually appealing user interfaces that enhance user experience. Our design process focuses on understanding user needs and business goals to create solutions that are both beautiful and functional."
        features={[
          'User research and persona development',
          'Wireframing and prototyping',
          'Visual design and branding',
          'Usability testing',
          'Design systems creation',
        ]}
        imageSrc="https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="UI/UX design process"
        icon={<Zap className="h-4 w-4" />}
        direction="rtl"
      />

      <ServiceDetail
        id="api"
        title="API Integration"
        description="We connect your applications with third-party services and data sources to extend functionality and streamline operations. Our API integration services ensure smooth data flow and system interoperability."
        features={[
          'Third-party API integration',
          'Custom API development',
          'API documentation and testing',
          'Webhooks implementation',
          'Data transformation and synchronization',
        ]}
        imageSrc="https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="API integration diagram"
        icon={<Settings className="h-4 w-4" />}
        direction="ltr"
      />

      <ServiceDetail
        id="performance"
        title="Performance Optimization"
        description="We improve the speed and efficiency of your web applications to enhance user experience and boost conversion rates. Our optimization services address everything from code quality to server response times."
        features={[
          'Website speed optimization',
          'Core Web Vitals improvement',
          'Code refactoring and cleanup',
          'Image and asset optimization',
          'Server-side performance tuning',
        ]}
        imageSrc="https://images.pexels.com/photos/7988079/pexels-photo-7988079.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
        imageAlt="Performance optimization chart"
        icon={<LineChart className="h-4 w-4" />}
        direction="rtl"
      />

      <CTA />
    </>
  );
}
