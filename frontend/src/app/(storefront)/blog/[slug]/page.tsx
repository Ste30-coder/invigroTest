import React from 'react';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/modules/blog/data/blog-posts';
import { BlogDetailContent } from '@/modules/blog/components/BlogDetailContent';
import { RelatedArticles } from '@/modules/blog/components/RelatedArticles';

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogDetailPageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);
  
  if (!post) {
    return {
      title: 'Post Not Found | Invigro',
    };
  }

  return {
    title: `${post.title} | Invigro Blog`,
    description: post.excerpt,
  };
}

export default function BlogDetailPage({ params }: BlogDetailPageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-white">
      <BlogDetailContent post={post} />
      <RelatedArticles currentSlug={post.slug} category={post.category} />
    </main>
  );
}
