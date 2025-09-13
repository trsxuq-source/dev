'use client';

import { motion } from 'framer-motion';
import {
  Code,
  Database,
  Layout,
  LineChart,
  Settings,
  Zap,
} from 'lucide-react';
import { SectionHeader } from '../ui/section-header';

const services = [
  {
    name: 'Frontend Development',
    description:
      'Modern, responsive interfaces built with React, Next.js and other cutting-edge technologies.',
    icon: Layout,
    href: '/services#frontend',
  },
  {
    name: 'Backend Development',
    description:
      'Robust server-side applications and APIs using Node.js, Python, and scalable database solutions.',
    icon: Database,
    href: '/services#backend',
  },
  {
    name: 'Full-Stack Solutions',
    description:
      'End-to-end web applications with seamless integration between frontend and backend systems.',
    icon: Code,
    href: '/services#fullstack',
  },
  {
    name: 'UI/UX Design',
    description:
      'User-centered design that enhances usability while creating visually stunning interfaces.',
    icon: Zap,
    href: '/services#design',
  },
  {
    name: 'API Integration',
    description:
      "Seamless connection with third-party services and data sources to extend your application's capabilities.",
    icon: Settings,
    href: '/services#api',
  },
  {
    name: 'Performance Optimization',
    description:
      'Speed up your web applications and improve user experience with our optimization techniques.',
    icon: LineChart,
    href: '/services#performance',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function ServicesOverview() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="Our Services"
          subtitle="We offer a comprehensive range of web development services to help your business succeed online."
          centered
        />

        <motion.div
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 sm:mt-20 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={item}
              className="flex flex-col bg-card shadow-sm rounded-xl hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col gap-6 p-6 md:p-8">
                <service.icon className="h-8 w-8 text-primary" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
