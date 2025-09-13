'use client';

import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';

interface ServiceDetailProps {
  id: string;
  title: string;
  description: string;
  features: string[];
  imageSrc: string;
  imageAlt: string;
  icon: React.ReactNode;
  direction?: 'ltr' | 'rtl';
}

export function ServiceDetail({
  id,
  title,
  description,
  features,
  imageSrc,
  imageAlt,
  icon,
  direction = 'ltr',
}: ServiceDetailProps) {
  return (
    <section id={id} className="py-16 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 gap-12 lg:grid-cols-2 items-center ${
            direction === 'rtl' ? 'lg:flex-row-reverse' : ''
          }`}
        >
          <motion.div
            initial={{ opacity: 0, x: direction === 'ltr' ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={direction === 'rtl' ? 'lg:order-last' : ''}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              {icon}
              <span>{title}</span>
            </div>
            <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
            <p className="mt-6 text-lg text-muted-foreground">{description}</p>
            <ul className="mt-8 space-y-3">
              {features.map((feature, index) => (
                <li key={index} className="flex gap-3">
                  <Check className="h-6 w-6 flex-shrink-0 text-primary" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Button asChild>
                <Link href="/contact">Get started</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: direction === 'ltr' ? 20 : -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`relative aspect-[4/3] overflow-hidden rounded-xl ${
              direction === 'rtl' ? 'lg:order-first' : ''
            }`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 32rem, (min-width: 768px) 100vw, 100vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
