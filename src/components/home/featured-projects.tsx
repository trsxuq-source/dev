'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { SectionHeader } from '../ui/section-header';

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description:
      'A fully-featured online store with product catalog, shopping cart, and payment processing.',
    image:
      'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Full-Stack',
    technologies: ['React', 'Node.js', 'MongoDB'],
  },
  {
    id: 2,
    title: 'Healthcare Dashboard',
    description:
      'Interactive analytics dashboard for a healthcare provider to visualize patient data.',
    image:
      'https://images.pexels.com/photos/5483071/pexels-photo-5483071.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'Frontend',
    technologies: ['Next.js', 'D3.js', 'Tailwind'],
  },
  {
    id: 3,
    title: 'Travel Booking App',
    description:
      'Mobile-first application for booking flights, hotels, and experiences.',
    image:
      'https://images.pexels.com/photos/4048182/pexels-photo-4048182.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    category: 'UI/UX',
    technologies: ['React Native', 'Firebase', 'Figma'],
  },
];

const filters = [
  { name: 'All', value: 'all' },
  { name: 'Frontend', value: 'Frontend' },
  { name: 'UI/UX', value: 'UI/UX' },
  { name: 'Full-Stack', value: 'Full-Stack' },
];

export function FeaturedProjects() {
  const [filter, setFilter] = useState('all');

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="Featured Projects"
          subtitle="Explore some of our recent work and see how we've helped our clients achieve their goals."
          centered
        />

        <div className="flex justify-center gap-2 mb-12">
          {filters.map((filterOption) => (
            <Button
              key={filterOption.value}
              variant={filter === filterOption.value ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(filterOption.value)}
              className="rounded-full"
            >
              {filterOption.name}
            </Button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-xl"
              >
                <div className="relative aspect-[16/9] bg-muted">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1280px) 384px, (min-width: 1024px) calc(33.3vw - 32px), (min-width: 640px) calc(50vw - 28px), calc(100vw - 32px)"
                    className="object-cover transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-5">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <Badge variant="outline" className="mb-2">
                        {project.category}
                      </Badge>
                      <h3 className="text-xl font-bold">{project.title}</h3>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="rounded-full h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="sr-only">View project</span>
                    </Button>
                  </div>
                  <p className="mt-2 text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-16 flex justify-center">
          <Button asChild>
            <Link href="/portfolio">View all projects</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
