import React from 'react';
import { BlogHero } from '@/modules/blog/components/BlogHero';
import { FeaturedBlogCard } from '@/modules/blog/components/FeaturedBlogCard';
import { BlogGrid } from '@/modules/blog/components/BlogGrid';

export const metadata = {
  title: 'Blog | Invigro',
  description: 'Pet care tips, nutrition guides, and wellness stories for cats and dogs.',
};

export default function BlogListingPage() {
  return (
    <main className="min-h-screen bg-white">
      <BlogHero />
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 py-16">
        <FeaturedBlogCard />
        <BlogGrid />
      </div>
    </main>
  );
}
