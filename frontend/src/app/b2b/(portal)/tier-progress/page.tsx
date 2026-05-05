import React from 'react';
import { TierComparisonCards } from '@/modules/b2b/components/tiers/TierComparisonCards';
import { FeatureComparisonMatrix } from '@/modules/b2b/components/tiers/FeatureComparisonMatrix';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import Image from 'next/image';

export const metadata = {
  title: 'Tier Progress | Wholesale Portal',
  description: 'View your tier benefits and requirements.',
};

export default function B2BTierProgressPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <span className="text-brand-maroon-dark text-[10px] font-bold uppercase tracking-widest">Partner Growth</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-maroon-dark mt-1 tracking-tight">Elevate Your Partnership</h2>
          <p className="text-gray-600 font-medium mt-2 max-w-xl leading-relaxed">
            Unlock greater margins, dedicated support, and priority fulfillment as you scale your operations with Invigro's wholesale ecosystem.
          </p>
        </div>
        
        <Button className="bg-[#E5E0D5] hover:bg-[#D5D0C5] text-brand-maroon-dark font-bold px-6 py-6 rounded-xl transition-all shadow-sm flex items-center gap-2 text-sm">
          <Download size={18} />
          Download Wholesale<br/>Price List
        </Button>
      </div>

      <TierComparisonCards />
      <FeatureComparisonMatrix />

      {/* Bottom CTA Banner */}
      <div className="relative rounded-[2rem] overflow-hidden bg-brand-maroon-dark py-16 px-12 mt-8 shadow-xl">
        <div className="absolute inset-0 opacity-20 mix-blend-multiply">
          <Image 
            src="/images/home/blog_and_footer_1776404317669.png"
            alt="Warehouse"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-white max-w-xl">
            <h3 className="text-3xl font-black mb-4">Ready for the Next Level?</h3>
            <p className="text-white/80 font-medium leading-relaxed">
              Join 2,500+ wholesale partners who have scaled their retail success with our premium tiering benefits. Detailed pricing schedules are available for immediate download.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Button className="bg-[#C28C2E] hover:bg-[#A87926] text-white font-bold px-8 py-6 rounded-xl shadow-xl transition-all text-sm">
              <Download size={16} className="mr-2" /> Download Full Price List (PDF)
            </Button>
            <Button variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 font-bold px-8 py-6 rounded-xl transition-all text-sm">
              Schedule Growth Review
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
