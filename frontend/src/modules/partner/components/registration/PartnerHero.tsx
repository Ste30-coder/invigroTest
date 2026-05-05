'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: '/images/partner/hero-1.png',
    title: 'Elevate Your Practice',
    description: 'Join an exclusive network of pet care professionals dedicated to superior nutrition and holistic wellness.',
    cta: 'Join the Network',
  },
  {
    id: 2,
    image: '/images/partner/hero-2.png',
    title: 'Together, We Thrive',
    description: 'Experience unparalleled growth through our refined referral ecosystem and professional support tools.',
    cta: 'Explore Benefits',
  },
  {
    id: 3,
    image: '/images/partner/hero-3.png',
    title: 'The Gold Standard',
    description: 'Partner with the only brand that bridges the gap between artisanal quality and scientific excellence.',
    cta: 'View Our Catalog',
  },
  {
    id: 4,
    image: '/images/partner/hero-4.png',
    title: 'Seamlessly Integrated',
    description: 'Manage your referrals, track earnings, and access premium assets through our state-of-the-art partner portal.',
    cta: 'Get Started Today',
  },
];

export function PartnerHero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, isPaused]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 mt-8">
      <div 
        className="relative w-full h-[500px] md:h-[650px] rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-12px_rgba(0,0,0,0.2)] group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-in-out",
              index === current ? "opacity-100 scale-100 z-10" : "opacity-0 scale-105 z-0 pointer-events-none"
            )}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover transition-transform duration-[10000ms] ease-linear scale-100 group-hover:scale-110"
              priority={index === 0}
            />
            
            {/* Soft Gradient Overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
            
            {/* Content Container */}
            <div className="absolute inset-y-0 left-0 flex flex-col justify-center px-10 md:px-24 max-w-4xl z-20">
              <div className={cn(
                "transition-all duration-1000 delay-300",
                index === current ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
              )}>
                <div className="mb-6 overflow-hidden">
                   <span className="inline-block border border-white/30 backdrop-blur-md bg-white/5 rounded-full px-5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/90 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
                     Partner Portal Exclusive
                   </span>
                </div>
                
                <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.05] tracking-tight drop-shadow-2xl">
                  {slide.title.split(' ').map((word, i) => (
                    <span key={i} className="block">{word}</span>
                  ))}
                </h1>
                
                <p className="text-white/80 text-lg md:text-xl font-medium leading-relaxed max-w-xl mb-12 drop-shadow-lg">
                  {slide.description}
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Button 
                    className="bg-brand-maroon hover:bg-brand-maroon-dark text-white rounded-full px-12 h-16 text-lg font-bold transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-brand-maroon/30 flex items-center gap-3 group/btn"
                  >
                    {slide.cta}
                    <ChevronRight size={22} className="group-hover/btn:translate-x-1.5 transition-transform" />
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="bg-white/10 hover:bg-white/20 border-white/30 text-white rounded-full px-10 h-16 text-lg font-bold backdrop-blur-md transition-all hover:border-white/50"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Controls - Manual Dots */}
        <div className="absolute bottom-12 left-10 md:left-24 flex items-center gap-6 z-30">
          <div className="flex items-center gap-3">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className="relative h-12 flex items-center group focus:outline-none"
                aria-label={`Go to slide ${index + 1}`}
              >
                <div className={cn(
                  "transition-all duration-700 rounded-full",
                  index === current 
                    ? "w-10 bg-brand-maroon h-2" 
                    : "w-2 bg-white/40 h-2 group-hover:bg-white/60"
                )} />
              </button>
            ))}
          </div>
          
          <div className="hidden md:flex items-center gap-3 text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">
            <span>0{current + 1}</span>
            <div className="w-12 h-[1px] bg-white/20"></div>
            <span>0{slides.length}</span>
          </div>
        </div>

        {/* Decorative elements for depth */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-brand-maroon/20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
      </div>
    </div>
  );
}
