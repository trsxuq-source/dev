'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import Image from 'next/image';
import { useCallback, useEffect, useState } from 'react';
import { SectionHeader } from '../ui/section-header';

const testimonials = [
  {
    id: 1,
    content:
      'DevCraft Studios transformed our outdated website into a modern, user-friendly platform that perfectly represents our brand. Their team was professional, responsive, and delivered beyond our expectations.',
    name: 'Sarah Johnson',
    position: 'CEO, Innovate Solutions',
    image:
      'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    content:
      'Working with DevCraft has been a game-changer for our e-commerce business. They not only built a beautiful, high-converting website but also optimized it for performance which has significantly increased our sales.',
    name: 'Michael Rodriguez',
    position: 'Founder, Urban Trends',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    content:
      'The team at DevCraft Studios approached our complex project with incredible skill and attention to detail. They delivered a sophisticated web application that has streamlined our operations and delighted our users.',
    name: 'Emily Chen',
    position: 'CTO, TechAdvance',
    image:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const next = useCallback(() => {
    setCurrent((current + 1) % testimonials.length);
  }, [current]);

  const prev = useCallback(() => {
    setCurrent((current - 1 + testimonials.length) % testimonials.length);
  }, [current]);

  useEffect(() => {
    if (!autoplay) return;

    const timer = setTimeout(() => {
      next();
    }, 6000);

    return () => clearTimeout(timer);
  }, [current, next, autoplay]);

  return (
    <section className="overflow-hidden py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="What our clients say"
          subtitle="Don't take our word for it. Hear from some of our amazing clients."
          centered
        />

        <div
          className="relative mx-auto mt-16 max-w-2xl"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          <Quote className="absolute -top-8 -left-8 h-16 w-16 text-primary/10" />

          <div className="relative h-80 sm:h-64 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0"
              >
                <blockquote className="h-full flex flex-col justify-between">
                  <p className="text-lg text-foreground">
                    {testimonials[current].content}
                  </p>
                  <div className="mt-10 flex items-center gap-x-4">
                    <div className="relative h-12 w-12 overflow-hidden rounded-full">
                      <Image
                        src={testimonials[current].image}
                        alt={testimonials[current].name}
                        fill
                        sizes="(max-width: 768px) 100vw, 48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="font-semibold">
                        {testimonials[current].name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonials[current].position}
                      </div>
                    </div>
                  </div>
                </blockquote>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="absolute -bottom-4 right-0 flex space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="h-9 w-9 rounded-full"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Previous testimonial</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="h-9 w-9 rounded-full"
            >
              <ArrowRight className="h-4 w-4" />
              <span className="sr-only">Next testimonial</span>
            </Button>
          </div>

          <div className="absolute bottom-16 right-0 flex space-x-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={cn(
                  'h-2 w-2 rounded-full transition-colors',
                  current === i ? 'bg-primary' : 'bg-primary/20'
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
