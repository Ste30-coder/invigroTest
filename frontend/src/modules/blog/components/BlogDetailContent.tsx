import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Calendar, User, Clock } from 'lucide-react';

interface BlogDetailContentProps {
  post: {
    title: string;
    category: string;
    date: string;
    author: string;
    content: string;
    image: string;
    tags: string[];
  };
}

export function BlogDetailContent({ post }: BlogDetailContentProps) {
  return (
    <article className="max-w-4xl mx-auto px-4 md:px-8 py-16">
      <div className="mb-8">
        <p className="text-sm font-bold tracking-widest uppercase mb-6 text-gray-500">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link> 
          <span className="mx-2">&gt;</span> 
          <Link href="/blog" className="hover:text-primary transition-colors">Blog</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-primary">{post.title}</span>
        </p>

        <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-none font-bold tracking-widest uppercase mb-6 px-4 py-1.5">
          {post.category}
        </Badge>

        <h1 className="text-4xl md:text-5xl font-black text-black leading-tight mb-8">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-gray-500 pb-8 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <User size={16} />
            <span className="font-bold text-gray-700">{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={16} />
            <span>5 min read</span>
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-[2/1] rounded-[2rem] overflow-hidden mb-12 shadow-sm">
        <Image 
          src={post.image} 
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content wrapper with prose classes for HTML content */}
      <div 
        className="prose prose-lg max-w-none prose-headings:font-black prose-headings:text-black prose-p:text-gray-600 prose-a:text-primary hover:prose-a:text-primary/80 prose-li:text-gray-600 mb-16"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div className="pt-8 border-t border-gray-100 flex flex-wrap gap-2 items-center">
        <span className="text-sm font-bold text-black mr-2">Tags:</span>
        {post.tags.map(tag => (
          <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-200 border-none">
            {tag}
          </Badge>
        ))}
      </div>
    </article>
  );
}
