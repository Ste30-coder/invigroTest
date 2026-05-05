import React from 'react';
import { BlogCard } from './BlogCard';
import { blogPosts } from '@/modules/blog/data/blog-posts';

export function BlogGrid() {
  const gridPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="mb-24">
      <h2 className="text-2xl font-black text-black mb-8">Latest Articles</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {gridPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
