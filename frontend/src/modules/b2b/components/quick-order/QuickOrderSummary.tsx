import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { quickOrderSummary } from '@/modules/b2b/data/b2b-quick-order';
import { ShoppingBag, ShieldCheck, Truck, MessageSquare } from 'lucide-react';

export function QuickOrderSummary() {
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm rounded-3xl bg-[#E5E0D5]/30 p-8">
        <div className="flex justify-between items-start mb-8">
          <h3 className="text-2xl font-black text-black">Order Summary</h3>
          <ShoppingBag size={48} className="text-gray-300 opacity-50" strokeWidth={1} />
        </div>

        <div className="space-y-4 mb-8">
          <div className="flex justify-between items-end">
            <span className="text-sm font-medium text-gray-600">Subtotal ({quickOrderSummary.itemsCount} Items)</span>
            <span className="text-lg font-black text-black">{quickOrderSummary.subtotal}</span>
          </div>
          <div className="flex justify-between items-end">
            <span className="text-sm font-medium text-gray-600">Free Shipping</span>
            <span className="text-xs font-bold text-black text-right max-w-[120px] leading-tight">{quickOrderSummary.shipping}</span>
          </div>
        </div>

        <div className="bg-[#ECFDF5]/50 rounded-2xl p-4 mb-8">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-black text-green-800 uppercase tracking-widest">Tiered Savings (Gold)</span>
            <span className="text-sm font-black text-green-700">{quickOrderSummary.savings}</span>
          </div>
          <p className="text-[9px] font-bold text-green-600 italic">You've unlocked the 10% wholesale volume discount!</p>
        </div>

        <div className="bg-white rounded-2xl p-5 mb-8 shadow-sm">
          <div className="flex justify-between items-end mb-2">
            <span className="text-[10px] font-bold text-brand-maroon-dark uppercase tracking-widest">Next Tier Progress</span>
            <span className="text-xs font-black text-black">{quickOrderSummary.nextTierProgress}%</span>
          </div>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-3 overflow-hidden">
            <div className="bg-brand-maroon-dark h-1.5 rounded-full" style={{ width: `${quickOrderSummary.nextTierProgress}%` }}></div>
          </div>
          <p className="text-[9px] font-medium text-gray-500 leading-relaxed">
            Add {quickOrderSummary.nextTierAmount} more to unlock {quickOrderSummary.nextTierName} ({quickOrderSummary.nextTierDiscount}).
          </p>
        </div>

        <div className="space-y-3 mb-8">
          <Button className="w-full bg-brand-maroon-dark hover:bg-black text-white h-14 rounded-xl font-bold shadow-xl shadow-brand-maroon-dark/20 transition-all text-sm">
            Add Items to Cart
          </Button>
          <Button variant="outline" className="w-full bg-white hover:bg-gray-50 text-black border-gray-200 h-14 rounded-xl font-bold transition-all text-sm">
            Save as Purchase Order (Draft)
          </Button>
        </div>

        <div className="flex justify-center gap-6">
          <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
            <ShieldCheck size={12} /> Secure Portal
          </div>
          <div className="flex items-center gap-1.5 text-[9px] font-bold text-gray-400 uppercase tracking-widest">
            <Truck size={12} /> B2B Priority
          </div>
        </div>
      </Card>

      <Card className="border-none shadow-xl rounded-[2rem] bg-brand-maroon-dark text-white p-8 overflow-hidden relative">
        <div className="absolute right-0 bottom-0 opacity-10 font-serif text-8xl leading-none italic select-none pointer-events-none">Atelier</div>
        <div className="relative z-10">
          <h3 className="text-xl font-black mb-2">Wholesale Support</h3>
          <p className="text-xs font-medium text-white/70 mb-6 leading-relaxed">
            Dedicated concierge for orders over $5,000. Text us for instant SKU availability checks.
          </p>
          <Button className="bg-[#C28C2E] hover:bg-[#A87926] text-white h-12 px-6 rounded-xl font-bold transition-all text-xs w-full sm:w-auto">
            <MessageSquare size={14} className="mr-2" /> Chat with Agent
          </Button>
        </div>
      </Card>
    </div>
  );
}
