import React from 'react';
import { BlogCard } from './BlogCard';
import { blogPosts } from '@/modules/blog/data/blog-posts';

interface RelatedArticlesProps {
  currentSlug: string;
  category: string;
}

export function RelatedArticles({ currentSlug, category }: RelatedArticlesProps) {
  // Find posts in the same category or just the latest ones, excluding the current post
  const relatedPosts = blogPosts
    .filter(post => post.slug !== currentSlug)
    .slice(0, 3); // Just take 3 for demo purposes

  if (relatedPosts.length === 0) return null;

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-black mb-4">Related Articles</h2>
          <p className="text-gray-500 font-medium">Continue reading more from our wellness journal.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {relatedPosts.map(post => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
