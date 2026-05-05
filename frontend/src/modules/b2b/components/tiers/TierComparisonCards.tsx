import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { currentTier, tiers } from '@/modules/b2b/data/b2b-tiers';
import { ShieldCheck, ArrowUpCircle, Award, Star, Diamond, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TierComparisonCards() {
  const getIcon = (name: string) => {
    switch(name) {
      case 'Bronze': return <Award size={20} />;
      case 'Silver': return <Star size={20} />;
      case 'Gold': return <ArrowUpCircle size={20} />;
      case 'Platinum': return <Diamond size={20} />;
      default: return <Award size={20} />;
    }
  };

  return (
    <div className="mb-16">
      <Card className="p-8 border-none shadow-xl rounded-[2rem] bg-brand-maroon-dark text-white mb-12 relative overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-[#ECFDF5]">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h3 className="text-2xl font-black mb-1">Current Standing: {currentTier.name}</h3>
              <p className="text-sm font-medium text-white/70">Active since {currentTier.activeSince}</p>
              <div className="flex gap-2 mt-3">
                {currentTier.benefits.map((b, i) => (
                  <Badge key={i} variant="outline" className="bg-brand-maroon border-none text-white text-[10px] uppercase tracking-widest">{b}</Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full md:w-1/2">
            <div className="flex justify-between items-end mb-2">
              <span className="text-xs font-bold uppercase tracking-widest">Progress to {currentTier.nextTier}</span>
              <span className="text-sm font-black text-[#C28C2E]">{currentTier.amountToNext} more to go</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3 mb-2 overflow-hidden flex">
              <div className="bg-[#C28C2E] h-3 rounded-full" style={{ width: `${currentTier.progress}%` }}></div>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-white/50 uppercase tracking-widest">
              <span>CURRENT ( {currentTier.progress}k)</span>
              <span>GOLD TARGET ( {currentTier.target}k)</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-8 h-8 rounded-full bg-[#FAFAFA] flex items-center justify-center border border-gray-200 text-brand-maroon-dark">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
        </div>
        <h3 className="text-xl font-black text-brand-maroon-dark">Tier Comparison</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tiers.map((tier) => (
          <Card key={tier.name} className={cn(
            "p-6 shadow-sm rounded-2xl relative flex flex-col transition-all",
            tier.status === 'CURRENT' ? "border-2 border-brand-maroon bg-white scale-105 z-10" : "border border-gray-100 bg-[#FAFAFA]"
          )}>
            <div className="flex justify-between items-start mb-6">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center shadow-inner",
                tier.status === 'CURRENT' ? "bg-brand-maroon text-white" : "bg-white text-gray-400"
              )}>
                {getIcon(tier.name)}
              </div>
              <Badge variant="outline" className={cn(
                "border-none text-[9px] font-black uppercase tracking-widest px-2 py-1",
                tier.status === 'CURRENT' ? "bg-[#C28C2E] text-white" : 
                tier.status === 'UPGRADE' ? "bg-brand-maroon-dark text-white" : 
                tier.status === 'ELITE' ? "bg-black text-white" : "bg-gray-200 text-gray-500"
              )}>
                {tier.status}
              </Badge>
            </div>

            <h4 className="text-lg font-black text-black">{tier.name}</h4>
            <div className="text-3xl font-black text-brand-maroon-dark mb-6">{tier.discount}</div>

            <ul className="space-y-4 mb-8 flex-1">
              <li className="flex items-start gap-2 text-xs font-bold text-gray-600">
                <svg className="w-4 h-4 text-green-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                {tier.req}
              </li>
              <li className="flex items-start gap-2 text-xs font-bold text-gray-600">
                <svg className="w-4 h-4 text-green-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                {tier.terms}
              </li>
              {tier.accountManager && (
                <li className="flex items-start gap-2 text-xs font-bold text-gray-600">
                  <svg className="w-4 h-4 text-green-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                  Account Manager
                </li>
              )}
              <li className="flex items-start gap-2 text-xs font-bold text-gray-600">
                <svg className="w-4 h-4 text-green-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
                {tier.shipping}
              </li>
              {tier.extra && (
                <li className="flex items-start gap-2 text-xs font-bold text-[#C28C2E]">
                  <Zap size={16} className="shrink-0" />
                  {tier.extra}
                </li>
              )}
            </ul>

            {tier.status === 'ACHIEVED' && <div className="text-center font-bold text-xs text-gray-400 bg-gray-200/50 py-3 rounded-lg uppercase tracking-widest mt-auto">Achieved</div>}
            {tier.status === 'CURRENT' && <Button className="w-full bg-brand-maroon-dark hover:bg-black text-white font-bold py-6 rounded-lg uppercase tracking-widest text-xs mt-auto shadow-xl">View Active Benefits</Button>}
            {tier.status === 'UPGRADE' && <div className="text-center font-bold text-xs text-brand-maroon-dark border-2 border-brand-maroon-dark/20 py-2.5 rounded-lg uppercase tracking-widest mt-auto">Target Gold</div>}
            {tier.status === 'ELITE' && <div className="text-center font-bold text-xs text-white bg-black py-3 rounded-lg uppercase tracking-widest mt-auto">Enquire Only</div>}
          </Card>
        ))}
      </div>
    </div>
  );
}
