import Image from 'next/image'
import Link from 'next/link'

const BLOG_POSTS = [
  { 
    title: "Understanding Gut Health in Senior Dogs", 
    date: "Mar 12, 2024", 
    tag: "NUTRITION",
    img: '/images/home/blog_senior_dog_health.png',
    slug: 'improve-pet-digestion-naturally'
  },
  { 
    title: "Cold-Pressed vs Kibble: The Science", 
    date: "Feb 28, 2024", 
    tag: "SCIENCE",
    img: '/images/home/blog_science_nutrition.png',
    slug: 'dog-nutrition-basics'
  },
  { 
    title: "How to Transition Your Pet's Diet", 
    date: "Feb 15, 2024", 
    tag: "GUIDE",
    img: '/images/home/blog_diet_transition.png',
    slug: 'indoor-cat-care-guide'
  }
]

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function LatestNewsSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold text-center mb-16 text-black">Latest News</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {BLOG_POSTS.map((post, i) => (
            <Card key={i} className="group cursor-pointer border-none shadow-none bg-transparent">
              <CardContent className="p-0">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] relative mb-6">
                  <Image src={post.img} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-[10px] font-bold text-black tracking-widest uppercase">
                    {post.tag}
                  </div>
                </div>
                <p className="text-[#9F9F9F] text-xs font-bold mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors leading-tight text-black">{post.title}</h3>
                <Button variant="link" asChild className="text-sm font-bold border-b-2 border-black pb-1 hover:border-primary hover:text-primary transition-all text-black p-0 h-auto rounded-none">
                  <Link href={`/blog/${post.slug}`}>Read More</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center">
          <Button variant="outline" className="text-sm font-bold border-none underline underline-offset-8 text-black hover:text-primary hover:bg-transparent transition-colors uppercase tracking-widest h-auto py-2">
            See All Highlights
          </Button>
        </div>
      </div>
    </section>
  )
}
