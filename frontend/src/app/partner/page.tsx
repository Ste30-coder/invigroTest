import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { PartnerHero } from '@/modules/partner/components/registration/PartnerHero';
import { GrowthTiers } from '@/modules/partner/components/registration/GrowthTiers';
import { PartnerRegistrationForm } from '@/modules/partner/components/registration/PartnerRegistrationForm';
import { Footer } from '@/components/layout/Footer';

export const metadata = {
  title: 'Partner Registration | Invigro',
  description: 'Join the Organic Atelier network. Partner with Invigro.',
};

export default function PartnerRegistrationPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFD] flex flex-col">
      {/* Custom Simplified Header - Premium Minimalist */}
      <header className="bg-white/80 backdrop-blur-xl py-6 border-b border-gray-100/50 sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="hover:opacity-80 transition-opacity active:scale-95 duration-200">
            <BrandLogo className="h-10 md:h-12" />
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden md:block text-sm font-medium">
              <span className="text-gray-400 mr-2">Already a partner?</span>
              <Link href="/partner/dashboard" className="text-brand-maroon font-extrabold hover:text-brand-maroon-dark transition-colors">
                Sign In
              </Link>
            </div>
            <Button className="bg-brand-maroon hover:bg-brand-maroon-dark text-white rounded-full px-6 font-bold text-sm shadow-lg shadow-brand-maroon/10 transition-all">
              Apply Now
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 space-y-24 pb-24">
        <PartnerHero />

        <div className="max-w-[1440px] mx-auto px-6 md:px-12">
          <GrowthTiers />
        </div>

        <section className="bg-brand-sage-light/30 py-32">
          <div className="max-w-[1440px] mx-auto px-6 md:px-12">
            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
              {/* Left Side: Network Image Card - High End */}
              <div className="lg:w-5/12 relative rounded-[3rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] min-h-[600px] group">
                <Image
                  src="/images/partner/hero-2.png" // using one of our premium images
                  alt="Partner Network"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-maroon-dark/60 mix-blend-multiply transition-opacity group-hover:opacity-40"></div>
                <div className="absolute inset-0 p-16 flex flex-col justify-end text-white bg-gradient-to-t from-brand-maroon-dark/90 via-brand-maroon-dark/20 to-transparent">
                  <div className="mb-12">
                    <div className="inline-flex items-center gap-2 border border-white/20 backdrop-blur-md bg-white/5 rounded-full px-4 py-1.5 text-[9px] font-black uppercase tracking-[0.2em] mb-6">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-yellow animate-pulse"></div>
                      Network of Excellence
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black mb-8 leading-[1.1] tracking-tighter">Grow your<br />practice with<br /><span className="text-brand-yellow">Invigro.</span></h2>
                    <p className="text-white/80 font-medium leading-relaxed max-w-sm text-base">
                      Join the most trusted referral ecosystem for pet care professionals. Built for clinicians, by nutrition experts.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10">
                    <div>
                      <p className="text-4xl font-black mb-1">450+</p>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Active Partners</p>
                    </div>
                    <div>
                      <p className="text-4xl font-black mb-1">12k</p>
                      <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">Successful Referrals</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Registration Form */}
              <div className="lg:w-7/12">
                <PartnerRegistrationForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
