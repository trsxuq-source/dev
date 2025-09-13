'use client';

import { motion } from 'framer-motion';
import { Code, Rocket, Target, Users } from 'lucide-react';
import { SectionHeader } from '../ui/section-header';

const values = [
  {
    name: 'Innovation',
    description:
      'We continuously explore new technologies and approaches to deliver cutting-edge solutions that keep our clients ahead of the curve.',
    icon: Rocket,
  },
  {
    name: 'Quality',
    description:
      'We believe in delivering exceptional quality in everything we do, from clean code to pixel-perfect designs and thorough testing.',
    icon: Code,
  },
  {
    name: 'Collaboration',
    description:
      'We work closely with our clients, fostering a transparent partnership throughout the entire development process.',
    icon: Users,
  },
  {
    name: 'Results-Driven',
    description:
      'We focus on creating solutions that not only look great but also deliver measurable business outcomes for our clients.',
    icon: Target,
  },
];

export function MissionSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <div>
            <SectionHeader
              title="Our Mission"
              subtitle="Crafting digital experiences that transform businesses."
              centered={false}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="mt-4 text-lg text-muted-foreground">
                At DevCraft Studios, we believe that exceptional web development
                is about more than just code—it's about creating meaningful
                digital experiences that solve real problems and drive business
                growth.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Founded in 2017, our team of six passionate developers and
                designers combines technical expertise with creative thinking to
                deliver custom web solutions that exceed expectations and
                achieve tangible results.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Whether you're a startup looking to establish your online
                presence or an established business seeking digital
                transformation, we're committed to being the partner that helps
                you succeed in the digital landscape.
              </p>
            </motion.div>
          </div>

          <div>
            <h3 className="text-2xl font-bold tracking-tight mb-8">
              Our Values
            </h3>

            <motion.div
              className="grid gap-6"
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 },
                },
              }}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              {values.map((value) => (
                <motion.div
                  key={value.name}
                  className="flex gap-4"
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    show: { opacity: 1, x: 0, transition: { duration: 0.5 } },
                  }}
                >
                  <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-lg font-medium">{value.name}</h4>
                    <p className="mt-1 text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
