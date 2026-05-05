import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const PROMO_IMG = '/images/home/promo_vet_breeder_1776403145155.png'

export function PartnerPromoCard() {
  return (
    <section className="py-8 md:py-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/5 border border-black/5 hover:shadow-black/10 transition-all duration-500 bg-[#E8E6E1] relative group">
          <div className="grid grid-cols-1 md:grid-cols-2 h-full">
            {/* Mobile Image (Shows First on Mobile) */}
            <div className="relative aspect-square sm:aspect-[4/3] md:hidden order-1 w-full bg-[#E8E6E1]">
              <Image 
                src={PROMO_IMG} 
                alt="Vet, Kennel, or Breeder" 
                fill 
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Left Content */}
            <div className="p-10 md:p-16 lg:p-24 flex flex-col justify-center order-2 md:order-1 text-center md:text-left items-center md:items-start relative z-10">
              <span className="text-primary font-bold text-xs sm:text-sm tracking-[0.2em] uppercase mb-6 opacity-90">Partner Program</span>
              <h2 className="text-4xl sm:text-5xl md:text-5xl lg:text-[64px] font-black text-[#2D2D2D] leading-[1.05] mb-8 tracking-[-0.02em]">
                Are you a<br className="hidden md:block" /> Vet, Kennel,<br className="hidden md:block" /> or Breeder?
              </h2>
              <p className="text-lg sm:text-xl md:text-2xl text-[#4A4A4A] mb-12 font-medium max-w-md">
                Earn with every pet parent you refer.
              </p>
              <Button asChild size="lg" className="rounded-2xl px-14 py-8 text-lg font-bold bg-[#8A2432] hover:bg-[#6A1A24] transition-all text-white w-full sm:w-auto shadow-xl shadow-[#8A2432]/30 hover:-translate-y-1 duration-300">
                <Link href="/partner">
                  Register
                </Link>
              </Button>
            </div>
            
            {/* Desktop Image (Shows Second on Desktop) */}
            <div className="relative hidden md:block md:h-[650px] order-2 bg-[#E8E6E1] overflow-hidden">
              <Image 
                src={PROMO_IMG} 
                alt="Vet, Kennel, or Breeder" 
                fill 
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#E8E6E1] via-transparent to-transparent w-32" />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
