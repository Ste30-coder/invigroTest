'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Truck } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ShippingThresholdsCard() {
  const [b2cFreeShipping, setB2cFreeShipping] = useState(true);
  const [b2bPriority, setB2bPriority] = useState('fifo');

  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm mb-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-brand-maroon-dark text-white p-2.5 rounded-lg shadow-md">
          <Truck size={20} />
        </div>
        <div>
          <h2 className="text-lg font-black text-primary tracking-tight">Shipping & Thresholds</h2>
          <p className="text-[10px] text-gray-400 font-medium mt-0.5">Logistics rules for B2C and B2B segments.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-xs text-primary">B2C Free Shipping</h4>
            <Switch checked={b2cFreeShipping} onCheckedChange={setB2cFreeShipping} className="data-[state=checked]:bg-brand-maroon-dark scale-90" />
          </div>
          
          <div className="relative mb-3">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <span className="text-gray-500 font-bold text-xs">₹</span>
            </div>
            <Input defaultValue="499" className="bg-white border-transparent rounded-lg h-10 pl-8 focus-visible:ring-primary/20 font-black text-base text-primary shadow-sm" />
          </div>
          <p className="text-[9px] text-gray-400 font-medium italic">Standard threshold for retail customers.</p>
        </div>

        <div className="bg-green-50/50 rounded-xl p-4 border border-green-100">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-xs text-primary">B2B Priority Rule</h4>
            <Badge className="bg-green-600 hover:bg-green-700 text-white border-none font-bold text-[7px] uppercase tracking-widest px-1.5 py-0">Active</Badge>
          </div>
          
          <div className="space-y-3">
            <div 
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => setB2bPriority('fifo')}
            >
              <div className={cn("w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center", b2bPriority === 'fifo' ? "border-green-600" : "border-gray-300 group-hover:border-gray-400")}>
                {b2bPriority === 'fifo' && <div className="w-1.5 h-1.5 rounded-full bg-green-600" />}
              </div>
              <span className={cn("text-xs font-medium", b2bPriority === 'fifo' ? "text-primary font-bold" : "text-gray-600")}>First-In, First-Out (Standard)</span>
            </div>
            <div 
              className="flex items-center gap-2.5 cursor-pointer group"
              onClick={() => setB2bPriority('high-volume')}
            >
              <div className={cn("w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center", b2bPriority === 'high-volume' ? "border-green-600" : "border-gray-300 group-hover:border-gray-400")}>
                {b2bPriority === 'high-volume' && <div className="w-1.5 h-1.5 rounded-full bg-green-600" />}
              </div>
              <span className={cn("text-xs font-medium", b2bPriority === 'high-volume' ? "text-primary font-bold" : "text-gray-600")}>High-Volume Priority (Accelerated)</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
