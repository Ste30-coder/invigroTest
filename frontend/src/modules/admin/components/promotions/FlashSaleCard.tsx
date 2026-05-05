import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Calendar as CalendarIcon } from 'lucide-react';
import { flashSale } from '../../data/admin-promotions';

export function FlashSaleCard() {
  return (
    <Card className="bg-green-700 text-white p-5 rounded-2xl border-none shadow-xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
      <div className="flex justify-between items-start z-10 relative">
        <h3 className="font-black text-lg">Flash Sale Live</h3>
        <Badge className="bg-orange-400 hover:bg-orange-400 text-white border-none font-bold text-[9px] uppercase tracking-wider px-2.5 py-0.5">
          Live Now
        </Badge>
      </div>

      <div className="z-10 relative flex flex-col items-center text-center mt-2">
        <div className="bg-white/20 p-3 rounded-full mb-3">
          <Zap size={20} className="text-white" />
        </div>
        <p className="text-[10px] font-bold text-white/80 uppercase tracking-widest mb-0.5">{flashSale.title}</p>
        <h2 className="text-2xl font-black mb-4">{flashSale.discount}</h2>

        <div className="flex items-center gap-2 w-full justify-center">
          <div className="bg-white/10 rounded-lg p-2 flex-1 backdrop-blur-sm">
            <span className="block text-lg font-black">{flashSale.timeLeft.hrs}</span>
            <span className="block text-[8px] font-bold text-white/60 uppercase tracking-widest mt-0.5">Hrs</span>
          </div>
          <div className="bg-white/10 rounded-lg p-2 flex-1 backdrop-blur-sm">
            <span className="block text-lg font-black">{flashSale.timeLeft.min}</span>
            <span className="block text-[8px] font-bold text-white/60 uppercase tracking-widest mt-0.5">Min</span>
          </div>
          <div className="bg-white/10 rounded-lg p-2 flex-1 backdrop-blur-sm">
            <span className="block text-lg font-black">{flashSale.timeLeft.sec}</span>
            <span className="block text-[8px] font-bold text-white/60 uppercase tracking-widest mt-0.5">Sec</span>
          </div>
          <div className="bg-orange-500/80 rounded-lg p-2 flex-1 backdrop-blur-sm border border-orange-400/50 flex flex-col items-center justify-center">
             <CalendarIcon size={14} className="mb-0.5" />
             <span className="block text-[8px] font-bold text-white uppercase tracking-widest mt-0.5">Next</span>
          </div>
        </div>
      </div>

      <div className="z-10 relative mt-4 pt-3 border-t border-white/10">
        <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest block mb-0.5">Next Scheduled</span>
        <div className="flex justify-between items-center text-xs font-bold">
          <span>{flashSale.nextScheduledName}</span>
          <span className="text-white/80">{flashSale.nextScheduledDate}</span>
        </div>
      </div>
      
      {/* Decorative */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
    </Card>
  );
}
