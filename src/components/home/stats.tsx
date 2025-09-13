'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from '../ui/section-header';

const stats = [
  { id: 1, name: 'Projects completed', value: '200+' },
  { id: 2, name: 'Client satisfaction rate', value: '98%' },
  { id: 3, name: 'Years in business', value: '8+' },
  { id: 4, name: 'Team members', value: '6' },
];

export function Stats() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="By the numbers"
          subtitle="We take pride in our work and the results we achieve for our clients."
          centered
        />

        <motion.dl
          className="mx-auto mt-16 grid grid-cols-1 gap-0.5 overflow-hidden rounded-2xl text-center sm:grid-cols-2 lg:grid-cols-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col bg-primary/5 p-8">
              <dt className="text-sm font-semibold leading-6 text-muted-foreground">
                {stat.name}
              </dt>
              <dd className="order-first text-3xl font-bold tracking-tight text-primary">
                {stat.value}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
