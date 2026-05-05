import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { blogPosts } from '@/modules/blog/data/blog-posts';

export function FeaturedBlogCard() {
  const featuredPost = blogPosts.find(post => post.featured) || blogPosts[0];

  return (
    <Card className="border-none shadow-sm overflow-hidden mb-16 rounded-[2rem] bg-white group">
      <div className="flex flex-col md:flex-row">
        <div className="md:w-1/2 relative min-h-[300px] md:min-h-[400px]">
          <Image 
            src={featuredPost.image} 
            alt={featuredPost.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
        <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center bg-[#FDFBF7]">
          <Badge className="w-fit bg-primary hover:bg-primary/90 text-white font-bold tracking-widest uppercase mb-4">
            {featuredPost.category}
          </Badge>
          <p className="text-gray-500 text-sm font-bold mb-3">{featuredPost.date}</p>
          <h2 className="text-3xl md:text-4xl font-black text-black leading-tight mb-4">
            {featuredPost.title}
          </h2>
          <p className="text-gray-600 mb-8 max-w-md text-sm md:text-base">
            {featuredPost.excerpt}
          </p>
          <Button asChild className="w-fit bg-primary hover:bg-black text-white rounded-full px-8 py-6 font-bold shadow-lg shadow-primary/20 transition-all">
            <Link href={`/blog/${featuredPost.slug}`}>
              Read More
              <ChevronRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
