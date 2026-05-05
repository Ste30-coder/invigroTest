import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const CATEGORIES = [
  { name: "Dog Food", img: '/images/home/dog_food_category_1776403172209.png' },
  { name: "Cat Food", img: '/images/home/cat_food_category_1776403160069.png' },
  { name: "Puppy", img: '/images/home/puppy_category_1776403189223.png' },
  { name: "Kitten", img: '/images/home/kitten_category_1776403201170.png' },
  { name: "Accessories", img: '/images/home/accessories_category_1776403214065.png' }
]

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function CategorySection() {
  return (
    <section className="py-24 bg-white relative">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8 sm:mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#3A3A3A] mb-3 tracking-tight">Find your category</h2>
            <div className="h-1 w-20 bg-primary/20 rounded-full"></div>
          </div>
          <Button variant="link" asChild className="text-[10px] sm:text-xs font-bold text-gray-500 hover:text-primary flex items-center group uppercase tracking-widest p-0 h-auto">
            <Link href="/shop">
              View All <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={14} />
            </Link>
          </Button>
        </div>
        
        {/* Horizontal Snap Scroll on Mobile / Grid on Desktop */}
        <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar">
          {CATEGORIES.map((cat, i) => (
            <Card key={i} className="min-w-[180px] sm:min-w-0 flex-shrink-0 snap-start bg-white rounded-2xl shadow-lg shadow-black/5 border-0 hover:shadow-xl transition-all text-center pb-6 overflow-hidden group">
              <CardContent className="p-0">
                <div className="h-[200px] sm:h-[250px] w-full overflow-hidden mb-5 relative bg-gray-50">
                  <Image src={cat.img} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                </div>
                <h3 className="font-black text-lg text-[#3A3A3A] mb-2">{cat.name}</h3>
                <Button variant="link" asChild className="text-[10px] font-bold text-primary underline underline-offset-4 uppercase tracking-[0.15em] p-0 h-auto hover:text-primary/80">
                  <Link href="/shop">Explore More</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
