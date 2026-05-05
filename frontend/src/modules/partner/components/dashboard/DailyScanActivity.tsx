'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { scanActivityChart } from '@/modules/partner/data/partner-dashboard';
import { cn } from '@/lib/utils';

export function DailyScanActivity() {
  const [activeTab, setActiveTab] = useState('scans');

  // We want to show around 21-24 bars. Our data has 21 entries now.
  const maxValue = Math.max(...scanActivityChart.map(d => Math.max(d.scans, d.conversions)), 100);

  return (
    <Card className="p-10 border-none shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)] rounded-[3rem] bg-white h-full flex flex-col transition-all hover:shadow-[0_40px_80px_-16px_rgba(0,0,0,0.08)]">
      <div className="flex justify-between items-start mb-16">
        <div>
          <h3 className="text-2xl font-black text-[#1A1A1A] tracking-tight">Daily Scan Activity</h3>
          <p className="text-sm font-medium text-gray-400 mt-1">Performance metrics for the last 30 days</p>
        </div>
        <div className="flex bg-[#F4F4F2] p-1.5 rounded-2xl">
          <button 
            onClick={() => setActiveTab('scans')}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300",
              activeTab === 'scans' ? "bg-[#EAEAE8] text-black shadow-sm" : "text-gray-400 hover:text-black"
            )}
          >
            Scans
          </button>
          <button 
            onClick={() => setActiveTab('conversions')}
            className={cn(
              "px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300",
              activeTab === 'conversions' ? "bg-[#EAEAE8] text-black shadow-sm" : "text-gray-400 hover:text-black"
            )}
          >
            Conversions
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-end">
        {/* Bars Container */}
        <div className="flex items-end justify-between gap-1.5 md:gap-2 h-64 mb-8">
          {scanActivityChart.map((data, i) => {
            const value = activeTab === 'scans' ? data.scans : data.conversions;
            const heightPercent = `${(value / maxValue) * 100}%`;
            
            return (
              <div key={i} className="flex-1 h-full flex items-end group relative">
                <div 
                  className={cn(
                    "w-full rounded-t-lg transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                    data.highlighted 
                      ? "bg-brand-maroon" 
                      : "bg-[#D6F7E5]"
                  )}
                  style={{ height: heightPercent, transitionDelay: `${i * 20}ms` }}
                ></div>
                
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 bg-[#1A1A1A] text-white text-[10px] font-black py-2 px-3 rounded-xl opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap z-20 shadow-xl">
                  {value} {activeTab}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-[6px] border-transparent border-t-[#1A1A1A]"></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Date Labels - Precisely aligned */}
        <div className="flex justify-between px-1">
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">1 OCT</span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">10 OCT</span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">20 OCT</span>
          <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">30 OCT</span>
        </div>
      </div>
    </Card>
  );
}
