import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const HERO_IMG = '/images/home/hero_pets_bowl_1776403101024.png'

export function HeroSection() {
  return (
    <section className="bg-primary pt-12 lg:pt-20 pb-0 overflow-hidden relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between relative z-10">

        {/* Left Content */}
        <div className="max-w-[600px] text-white py-8 lg:py-12 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1 w-full mt-4 lg:mt-0">
          <h1 className="hero-heading text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold mb-6 text-balance text-white">
            Premium Pet Food for Optimal Nutrition & Taste
          </h1>
          <p className="text-base md:text-lg text-white/90 mb-10 max-w-[460px] leading-relaxed font-medium">
            Give your pets the best with our curated premium selections, crafted for health and happiness.
          </p>
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-2 w-full sm:w-auto">
            <Button asChild className="bg-primary text-white px-10 py-6 rounded-none text-sm font-medium uppercase tracking-[0.2em] hover:bg-brand-maroon-dark shadow-2xl transition-all duration-300 w-full sm:w-auto flex items-center gap-4">
              <Link href="/shop">
                <span className="text-xl leading-none font-light">&rarr;</span>
                <span>Shop Now</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative w-full lg:w-1/2 flex justify-center lg:justify-end order-1 lg:order-2">
          {/* Use specific heights instead of strict aspect ratio to prevent severe mobile cropping */}
          <div className="relative w-full max-w-[500px] lg:max-w-[700px] h-[300px] sm:h-[400px] lg:h-[550px]">
            <Image
              src={HERO_IMG}
              alt="Pets and Food"
              fill
              className="object-cover object-top lg:object-center relative z-10 rounded-2xl lg:rounded-none"
              priority
            />
          </div>
        </div>
      </div>

      {/* Dot pattern background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 2px, transparent 0)', backgroundSize: '32px 32px' }}></div>
    </section>
  )
}
