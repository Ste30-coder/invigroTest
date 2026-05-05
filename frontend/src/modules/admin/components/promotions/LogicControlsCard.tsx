'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { SlidersHorizontal } from 'lucide-react';

export function LogicControlsCard() {
  const [orderExclusivity, setOrderExclusivity] = useState(true);

  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-black text-base text-primary flex items-center gap-2">
          Logic Controls
          <SlidersHorizontal size={16} className="text-gray-400" />
        </h3>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-bold text-xs text-primary">Order exclusivity</h4>
          <p className="text-[10px] text-gray-400 font-medium">Only one coupon applicable per order</p>
        </div>
        <Switch checked={orderExclusivity} onCheckedChange={setOrderExclusivity} className="scale-90" />
      </div>

      <div className="bg-red-50/50 border-l-4 border-brand-maroon-dark p-3 rounded-r-xl">
        <span className="text-[9px] font-bold uppercase tracking-widest text-brand-maroon-dark flex items-center gap-1.5 mb-0.5">
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          Precedence Rule
        </span>
        <p className="text-xs font-medium text-gray-700">
          <span className="font-bold text-primary">Coupon</span> takes precedence over <span className="font-bold text-primary">referral discount</span>.
        </p>
      </div>
    </Card>
  );
}
