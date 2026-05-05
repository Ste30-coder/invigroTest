import React from 'react';
import Image from 'next/image';

export function B2BRegistrationHero() {
  return (
    <div className="relative w-full h-full min-h-screen bg-brand-maroon-dark overflow-hidden flex flex-col p-12">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 opacity-40 mix-blend-multiply">
        <Image 
          src="/images/home/blog_dog_grass_1776403330184.png" // using a dog image placeholder
          alt="B2B Background"
          fill
          className="object-cover object-center"
          priority
        />
      </div>
      
      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-maroon-dark/90 via-brand-maroon-dark/60 to-transparent"></div>

      <div className="relative z-10">
        <h3 className="text-[#E5E0D5] font-bold text-lg mb-16 tracking-tight">Invigro Wholesale</h3>
        
        <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-8">
          Grow your<br />
          <span className="text-[#C28C2E]">Pet<br />Enterprise</span><br />
          with the<br />
          Atelier.
        </h1>

        <p className="text-white/80 font-medium leading-relaxed max-w-sm text-sm">
          Join an ecosystem dedicated to premium animal care and artisan-grade nutritional products.
        </p>
      </div>

      <div className="relative z-10 mt-auto pt-12">
        <div className="bg-[#E5E0D5]/90 backdrop-blur-sm p-6 rounded-2xl max-w-sm shadow-xl border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-[#C28C2E] flex items-center justify-center text-white">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
            </div>
            <div>
              <h4 className="font-bold text-brand-maroon-dark">Gold Tier Eligibility</h4>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Unlock exclusive bulk pricing</p>
            </div>
          </div>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-xs font-bold text-black">
              <svg className="text-black" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              Dedicated Account Manager
            </li>
            <li className="flex items-center gap-2 text-xs font-bold text-black">
              <svg className="text-black" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              30-Day Credit Terms
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
