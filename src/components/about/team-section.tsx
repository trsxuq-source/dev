'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';
import { SectionHeader } from '../ui/section-header';

const team = [
  {
    name: 'Alex Rodriguez',
    position: 'Founder & Lead Developer',
    bio: 'Full-stack developer with over 10 years of experience building scalable web applications.',
    image:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    name: 'Sarah Johnson',
    position: 'UI/UX Designer',
    bio: 'Creative designer who combines aesthetics with usability to create exceptional user experiences.',
    image:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    name: 'David Kim',
    position: 'Frontend Developer',
    bio: 'React specialist focused on building beautiful, interactive user interfaces.',
    image:
      'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    name: 'Michael Chen',
    position: 'Backend Developer',
    bio: 'Expert in server architecture, databases, and API development with a focus on performance.',
    image:
      'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    name: 'Emily Wilson',
    position: 'Project Manager',
    bio: 'Organized and detail-oriented project manager ensuring on-time and on-budget delivery.',
    image:
      'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
  },
  {
    name: 'James Taylor',
    position: 'DevOps Engineer',
    bio: 'Infrastructure specialist focused on deployment automation and performance optimization.',
    image:
      'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600',
    social: {
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com',
    },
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

export function TeamSection() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          title="Meet our team"
          subtitle="We're a small team of passionate developers and designers dedicated to creating exceptional digital experiences."
          centered
        />

        <motion.div
          className="mx-auto mt-16 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {team.map((member) => (
            <motion.div
              key={member.name}
              variants={item}
              className="group relative overflow-hidden rounded-xl bg-card"
            >
              <div className="aspect-[3/4] bg-muted overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={300}
                  height={400}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-80 transition-all duration-300 flex items-end">
                  <div className="p-6">
                    <div className="flex space-x-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full h-8 w-8"
                        asChild
                      >
                        <Link href={member.social.twitter} target="_blank">
                          <Twitter className="h-4 w-4" />
                          <span className="sr-only">Twitter</span>
                        </Link>
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full h-8 w-8"
                        asChild
                      >
                        <Link href={member.social.linkedin} target="_blank">
                          <Linkedin className="h-4 w-4" />
                          <span className="sr-only">LinkedIn</span>
                        </Link>
                      </Button>
                      <Button
                        variant="secondary"
                        size="icon"
                        className="rounded-full h-8 w-8"
                        asChild
                      >
                        <Link href={member.social.github} target="_blank">
                          <Github className="h-4 w-4" />
                          <span className="sr-only">GitHub</span>
                        </Link>
                      </Button>
                    </div>
                    <p className="text-foreground opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="mt-1 text-muted-foreground">{member.position}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
