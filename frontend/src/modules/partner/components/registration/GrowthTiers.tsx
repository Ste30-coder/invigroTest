import React from 'react';
import { Card } from '@/components/ui/card';
import { partnerTiers } from '@/modules/partner/data/partner-registration';
import { Star, Sparkles, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function GrowthTiers() {
  return (
    <section className="py-32">
      <div className="max-w-[1440px] mx-auto">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 border border-brand-maroon/10 bg-brand-maroon/5 rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-brand-maroon mb-6">
            Scalable Benefits
          </div>
          <h2 className="text-5xl md:text-6xl font-black text-brand-maroon-dark mb-6 tracking-tight">Rewarding Growth Tiers</h2>
          <p className="text-gray-500 font-medium text-lg max-w-2xl mx-auto leading-relaxed">
            Scalable rewards designed to grow in harmony with your practice as your network of pet parents expands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {partnerTiers.map((tier) => (
            <Card 
              key={tier.name}
              className={cn(
                "relative rounded-[3rem] p-10 md:p-12 transition-all duration-500 hover:-translate-y-2 group overflow-hidden h-full",
                tier.premium 
                  ? "bg-brand-maroon-dark text-white border-transparent shadow-[0_40px_80px_-15px_rgba(90,11,38,0.25)]" 
                  : "bg-white border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)]"
              )}
            >
              {tier.recommended && (
                <div className="absolute top-0 right-0 bg-brand-yellow text-brand-maroon-dark text-[10px] font-black uppercase tracking-[0.2em] px-8 py-2 rounded-bl-[2rem] shadow-sm z-10">
                  Popular Choice
                </div>
              )}
              
              <div className="flex justify-between items-start mb-12">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-500 group-hover:rotate-6",
                  tier.premium ? "bg-white/10" : tier.recommended ? "bg-brand-yellow/10 text-brand-yellow-dark" : "bg-brand-sage-light text-brand-maroon"
                )}>
                  {tier.icon === 'sparkles' ? <Sparkles size={32} /> : <Star size={32} />}
                </div>
                {tier.premium && <Sparkles className="text-white/5 absolute -right-4 -top-4" size={120} />}
              </div>

              <h3 className="text-3xl font-black mb-4 tracking-tight">{tier.name}</h3>
              <div className="flex items-baseline gap-2 mb-8">
                <span className={cn(
                  "text-5xl font-black",
                  tier.premium ? "text-white" : tier.recommended ? "text-brand-yellow-dark" : "text-brand-maroon"
                )}>{tier.commission}</span>
                <span className={cn("text-xs font-black uppercase tracking-[0.2em]", tier.premium ? "text-white/50" : "text-gray-400")}>Base Commission</span>
              </div>

              <p className={cn("text-base font-medium leading-relaxed mb-12", tier.premium ? "text-white/70" : "text-gray-500")}>
                {tier.description}
              </p>

              <div className="space-y-5">
                {tier.perks.map((perk, i) => (
                  <div key={i} className="flex items-center gap-4 group/perk">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center transition-colors",
                      tier.premium ? "bg-brand-yellow/20 text-brand-yellow" : "bg-brand-sage-light text-brand-maroon"
                    )}>
                      <CheckCircle2 size={14} strokeWidth={3} />
                    </div>
                    <span className={cn("text-sm font-bold tracking-tight", tier.premium ? "text-white/90" : "text-gray-700")}>{perk}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
