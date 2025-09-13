'use client';

import { Badge } from '@/components/ui/badge';
import { blogPosts } from '@/lib/data';
import { CalendarIcon } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const categories = [
  { name: 'All', value: 'all' },
  { name: 'Technology', value: 'Technology' },
  { name: 'Design', value: 'Design' },
  { name: 'Performance', value: 'Performance' },
  { name: 'Backend', value: 'Backend' },
  { name: 'Accessibility', value: 'Accessibility' },
];

export function BlogGrid() {
  const [filter, setFilter] = useState('all');

  const filteredPosts =
    filter === 'all'
      ? blogPosts
      : blogPosts.filter((post) => post.category === filter);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((category) => (
          <Badge
            key={category.value}
            variant={filter === category.value ? 'default' : 'outline'}
            className="cursor-pointer px-4 py-2"
            onClick={() => setFilter(category.value)}
          >
            {category.name}
          </Badge>
        ))}
      </div>

      <motion.div
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        layout
      >
        <AnimatePresence>
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group relative flex flex-col overflow-hidden rounded-xl bg-card"
            >
              <div className="relative aspect-[16/9] bg-muted">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 1280px) 384px, (min-width: 1024px) calc(33.3vw - 32px), (min-width: 640px) calc(50vw - 28px), calc(100vw - 32px)"
                  className="object-cover transition-all duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              <div className="flex-1 p-6">
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Badge variant="outline">{post.category}</Badge>
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="h-3 w-3" /> {post.date}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </Link>

                <p className="mt-2 text-muted-foreground">{post.excerpt}</p>
              </div>

              <div className="p-6 pt-0">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full">
                    {/* This would be the author's image, using a placeholder for now */}
                    <div className="h-full w-full bg-muted-foreground/20 flex items-center justify-center">
                      {post.author.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium">{post.author}</p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
