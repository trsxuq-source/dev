'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { useState } from 'react';

const categories = [
  { name: 'All', value: 'all' },
  { name: 'Frontend', value: 'Frontend' },
  { name: 'UI/UX', value: 'UI/UX' },
  { name: 'Full-Stack', value: 'Full-Stack' },
  { name: 'Mobile', value: 'Mobile' },
];

export function ProjectGrid() {
  const [filter, setFilter] = useState('all');
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <Button
            key={category.value}
            variant={filter === category.value ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter(category.value)}
            className="rounded-full"
          >
            {category.name}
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
              className="group relative overflow-hidden rounded-xl bg-card"
              onClick={() => setActiveProject(project.id)}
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
                    <p className="text-sm text-muted-foreground mt-1">
                      Client: {project.client}
                    </p>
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

              {activeProject === project.id && (
                <div className="absolute inset-0 bg-background/95 backdrop-blur-sm p-6 flex flex-col animate-in fade-in-0 zoom-in-95 duration-200">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute top-4 right-4"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveProject(null);
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4 rotate-45" />
                    <span className="sr-only">Close</span>
                  </Button>

                  <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">
                    {project.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <h4 className="text-sm font-medium">Client</h4>
                      <p className="text-muted-foreground">{project.client}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium">Category</h4>
                      <p className="text-muted-foreground">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <h4 className="text-sm font-medium mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <Button className="w-full" asChild>
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2"
                      >
                        Visit Project <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
