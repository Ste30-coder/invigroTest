'use client'

import React from 'react'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

export function RevenueChart() {
  // Mock data for the bars
  const bars = [40, 25, 55, 35, 45, 65, 30, 80, 75, 40, 55, 20, 60, 50, 65, 35, 75, 55, 40]

  return (
    <Card className="bg-white p-6 rounded-2xl shadow-sm border-none flex-grow">
      <CardHeader className="p-0 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center space-y-4 md:space-y-0">
        <div>
          <CardTitle className="text-xl font-bold text-black mb-1">Revenue Analysis</CardTitle>
          <CardDescription className="text-[10px] text-gray-400 font-medium">Comparing gross revenue vs target over 30 days</CardDescription>
        </div>
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-[#B2C5B2]"></div>
             <span className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Actual Revenue</span>
           </div>
           <div className="flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-brand-tan"></div>
             <span className="text-[9px] font-black uppercase text-gray-400 tracking-tighter">Target Line</span>
           </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="relative h-[240px] w-full flex items-end justify-between gap-1.5 px-0 md:px-6">
           {/* Grid Lines */}
           <div className="absolute inset-x-0 inset-y-0 flex flex-col justify-between pointer-events-none px-0">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-full border-t border-gray-50 flex items-center">
                   <span className="text-[9px] font-bold text-gray-300 -ml-0 md:-ml-8">{i === 1 ? '$10k' : i === 2 ? '$5k' : i === 3 ? '$2k' : '$0'}</span>
                </div>
              ))}
           </div>

           {/* Target Line */}
           <div className="absolute top-[40%] left-0 right-0 h-[1.5px] bg-brand-tan z-10 opacity-80"></div>

           {/* Bars */}
           {bars.map((height, i) => (
             <div 
              key={i} 
              style={{ height: `${height}%` }}
              className="flex-grow bg-[#E0E8E0] rounded-t-md relative group transition-all hover:bg-[#B2C5B2] hover:scale-x-110 cursor-pointer"
             >
               <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-white text-[9px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                 $ {height * 100}
               </div>
             </div>
           ))}
        </div>
      </CardContent>
    </Card>
  )
}
