'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Tag, Edit2 } from 'lucide-react';

export function LoyaltyLogicSection() {
  const [oneCoupon, setOneCoupon] = useState(true);
  const [stackLoyalty, setStackLoyalty] = useState(false);

  return (
    <div className="mt-8">
      <div className="mb-5">
        <span className="text-[10px] font-bold uppercase tracking-widest text-orange-600 block mb-1">Section 11.2 & 11.4</span>
        <h2 className="text-2xl font-black text-green-800 tracking-tight">Coupons & Loyalty Logic</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left Column - Enforcements */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="bg-gray-100 p-5 rounded-2xl border-none shadow-none">
            <h3 className="font-black text-lg text-primary mb-1">Coupon Enforcement</h3>
            <p className="text-[10px] text-gray-500 font-medium mb-4">Global restrictions for discount application</p>
            
            <div className="space-y-3">
              <div className="bg-white p-3 rounded-xl flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="text-green-600"><Tag size={16} /></div>
                  <span className="font-bold text-xs text-primary">One coupon per order</span>
                </div>
                <Switch checked={oneCoupon} onCheckedChange={setOneCoupon} className="data-[state=checked]:bg-brand-maroon-dark scale-90" />
              </div>
              <div className="bg-white/50 p-3 rounded-xl flex items-center justify-between border border-white">
                <div className="flex items-center gap-2">
                  <div className="text-gray-400"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg></div>
                  <span className="font-bold text-xs text-gray-400">Stack with Loyalty points</span>
                </div>
                <Switch checked={stackLoyalty} onCheckedChange={setStackLoyalty} className="scale-90" />
              </div>
            </div>
          </Card>

          <Card className="bg-brand-maroon-dark text-white p-5 rounded-2xl border-none shadow-xl relative overflow-hidden">
            <h3 className="font-black text-lg mb-4 relative z-10">Customer Scope</h3>
            <div className="flex gap-3 relative z-10">
              <Badge className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-3 py-1.5 font-bold rounded-lg text-xs transition-colors cursor-pointer">B2C Retail</Badge>
              <Badge className="bg-orange-600 hover:bg-orange-700 text-white border-none px-3 py-1.5 font-bold rounded-lg text-xs transition-colors cursor-pointer shadow-lg">B2B Wholesale</Badge>
            </div>
            <p className="text-[9px] text-white/60 font-medium italic mt-4 relative z-10">
              Scope determines which coupons appear in the autocomplete for each segment.
            </p>
            {/* Background pattern */}
            <div className="absolute -bottom-6 -right-6 opacity-10">
              <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
            </div>
          </Card>
        </div>

        {/* Right Column - Matrix */}
        <div className="lg:col-span-8">
          <Card className="bg-brand-sage-light p-5 rounded-2xl border-none shadow-none h-full relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-900/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-brand-maroon-dark text-white p-2.5 rounded-lg shadow-lg">
                  <Tag size={20} />
                </div>
                <div>
                  <h3 className="font-black text-xl text-primary tracking-tight">Loyalty Points Matrix</h3>
                  <p className="text-xs text-gray-500 font-medium">Configure earn and redemption ratios</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <span className="text-[9px] font-bold text-orange-600 uppercase tracking-widest block mb-3">Earning Rate</span>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-black text-primary">1</span>
                    <span className="text-xs font-bold text-gray-400">pt</span>
                    <span className="text-lg font-black text-gray-300">=</span>
                    <span className="text-2xl font-black text-primary">10</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Calculated on net order value after discounts.
                  </p>
                  <div className="mt-4 flex h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div className="bg-green-600 w-1/2"></div>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <span className="text-[9px] font-bold text-orange-600 uppercase tracking-widest block mb-3">Redemption Rate</span>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-2xl font-black text-primary">10</span>
                    <span className="text-xs font-bold text-gray-400">pts</span>
                    <span className="text-lg font-black text-gray-300">=</span>
                    <span className="text-2xl font-black text-primary">₹1</span>
                  </div>
                  <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
                    Fixed exchange rate for store credit.
                  </p>
                </div>
              </div>

              <div className="bg-orange-100/50 p-4 rounded-xl border border-orange-200/50 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-xs text-orange-900">Maximum Redemption Cap</h4>
                  <p className="text-[10px] text-orange-700/70 font-medium">User can pay up to 20% of order value using points</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black text-orange-900">20%</span>
                  <div className="bg-orange-600 text-white p-1 rounded-md cursor-pointer hover:bg-orange-700 transition-colors">
                    <Edit2 size={12} />
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
