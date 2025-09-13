'use client';
import { motion } from 'framer-motion';
import {
  Search,
  PenTool,
  Code,
  Rocket,
  CheckCircle,
  Shield,
} from 'lucide-react';
import { SectionHeader } from '../ui/section-header';

const processSteps = [
  {
    id: 1,
    title: 'Discovery & Research',
    description: 'We start by understanding your business goals, target audience, and technical requirements through detailed consultation.',
    icon: Search,
  },
  {
    id: 2,
    title: 'Design & Planning',
    description: 'Our team creates wireframes, mockups, and a comprehensive project plan tailored to your specific needs.',
    icon: PenTool,
  },
  {
    id: 3,
    title: 'Development & Testing',
    description: 'We build your solution using cutting-edge technologies, with continuous testing to ensure quality and performance.',
    icon: Code,
  },
  {
    id: 4,
    title: 'Quality Assurance',
    description: 'Thorough testing and quality checks to ensure your solution meets the highest standards and performs flawlessly.',
    icon: Shield,
  },
  {
    id: 5,
    title: 'Launch & Deploy',
    description: 'We handle the deployment process and ensure everything runs smoothly in your production environment.',
    icon: Rocket,
  },
  {
    id: 6,
    title: 'Support & Maintenance',
    description: 'Ongoing support and maintenance to keep your solution updated, secure, and performing at its best.',
    icon: CheckCircle,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6
    } 
  },
};

export function WorkingProcess() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="Our Working Process"
          subtitle="We follow a proven methodology to deliver exceptional results for every project we undertake."
          centered
        />
        
        <motion.div
          className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {processSteps.map((step) => (
            <motion.div
              key={step.id}
              variants={item}
              className="group relative flex justify-center"
            >
              {/* Step Card */}
              <div className="flex flex-col items-center text-center max-w-xs w-full p-3 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm group-hover:border-primary/30 group-hover:bg-card/80 transition-all duration-300">
                {/* Icon Container */}
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors duration-300">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                
                {/* Content */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}