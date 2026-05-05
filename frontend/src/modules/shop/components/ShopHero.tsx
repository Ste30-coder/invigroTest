import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const HERO_BG = '/images/home/hero_pets_bowl_1776403101024.png'

export function ShopHero() {
  return (
    <section className="relative h-[316px] flex flex-col items-center justify-center bg-primary overflow-hidden">
      <Image 
        src={HERO_BG} 
        alt="Shop Banner" 
        fill 
        className="object-cover opacity-20"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-primary opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>

      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-bold text-white mb-4">Shop</h1>
        <nav className="flex items-center justify-center bg-white/10 backdrop-blur-md px-6 py-2 rounded-lg">
          <Link href="/" className="text-white font-bold hover:underline">Home</Link>
          <ChevronRight className="text-white mx-2" size={16} />
          <span className="text-white">Shop</span>
        </nav>
      </div>
    </section>
  )
}
