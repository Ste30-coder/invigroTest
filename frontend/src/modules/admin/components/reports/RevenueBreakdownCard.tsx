'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export function RevenueBreakdownCard() {
  const [view, setView] = useState<'Monthly' | 'Weekly'>('Monthly');

  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm h-full min-h-[300px] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-5 gap-3">
        <h3 className="text-lg font-black text-primary tracking-tight">Revenue Breakdown by Channel</h3>
        <div className="flex items-center gap-3 text-xs font-bold">
          <button 
            onClick={() => setView('Monthly')} 
            className={cn("transition-colors", view === 'Monthly' ? "text-brand-maroon-dark bg-red-50 px-3 py-1 rounded-full" : "text-gray-400 hover:text-black")}
          >
            Monthly
          </button>
          <button 
            onClick={() => setView('Weekly')} 
            className={cn("transition-colors", view === 'Weekly' ? "text-brand-maroon-dark bg-red-50 px-3 py-1 rounded-full" : "text-gray-400 hover:text-black")}
          >
            Weekly
          </button>
        </div>
      </div>
      
      {/* Placeholder for chart */}
      <div className="flex-1 border-b border-gray-100 flex items-end pb-6">
        <div className="w-full flex items-end justify-between h-36 px-4">
          <div className="w-12 bg-brand-maroon-dark/20 rounded-t-sm h-[60%]"></div>
          <div className="w-12 bg-brand-maroon-dark/40 rounded-t-sm h-[45%]"></div>
          <div className="w-12 bg-brand-maroon-dark/60 rounded-t-sm h-[85%]"></div>
          <div className="w-12 bg-brand-maroon-dark/80 rounded-t-sm h-[30%]"></div>
        </div>
      </div>

      <div className="pt-4 flex justify-between px-4">
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">DIRECT B2C</span>
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">WHOLESALE B2B</span>
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">RETAIL QR</span>
        <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">PARTNER APPS</span>
      </div>
    </Card>
  );
}
