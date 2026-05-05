import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface BlogCardProps {
  post: {
    slug: string;
    title: string;
    category: string;
    date: string;
    excerpt: string;
    image: string;
  };
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Card className="group cursor-pointer border-none shadow-none bg-transparent">
      <CardContent className="p-0 flex flex-col h-full">
        <div className="rounded-[2rem] overflow-hidden aspect-[4/3] relative mb-6">
          <Image 
            src={post.image} 
            alt={post.title} 
            fill 
            className="object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute top-4 left-4 bg-white px-4 py-1.5 rounded-full text-[10px] font-bold text-primary tracking-widest uppercase shadow-sm">
            {post.category}
          </div>
        </div>
        <p className="text-gray-400 text-xs font-bold mb-2 uppercase tracking-wider">{post.date}</p>
        <h3 className="text-xl font-black mb-3 group-hover:text-primary transition-colors leading-tight text-black flex-1">
          {post.title}
        </h3>
        <p className="text-gray-500 text-sm mb-5 line-clamp-2">
          {post.excerpt}
        </p>
        <Button variant="link" asChild className="text-sm font-bold border-b-2 border-black pb-1 hover:border-primary hover:text-primary transition-all text-black p-0 h-auto rounded-none w-fit">
          <Link href={`/blog/${post.slug}`}>Read More</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
