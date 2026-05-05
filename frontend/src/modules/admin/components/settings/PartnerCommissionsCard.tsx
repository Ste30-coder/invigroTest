import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Star, Edit2 } from 'lucide-react';

export function PartnerCommissionsCard() {
  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm h-full flex flex-col relative overflow-hidden">
      {/* Decorative side bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-orange-400 to-orange-600"></div>

      <div className="flex items-center gap-2.5 mb-5">
        <div className="bg-orange-100 text-orange-600 p-1.5 rounded-full">
          <Star size={14} className="fill-orange-600" />
        </div>
        <h3 className="text-base font-black text-primary tracking-tight">Partner Commissions</h3>
      </div>

      <div className="space-y-4 mb-6 flex-1">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <span className="text-xs font-medium text-gray-600">Standard Tier</span>
          <span className="font-black text-primary text-sm">5%</span>
        </div>
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <span className="text-xs font-medium text-gray-600">Silver Tier</span>
          <span className="font-black text-primary text-sm">8.5%</span>
        </div>
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <span className="text-xs font-medium text-gray-600">Gold Tier</span>
          <span className="font-black text-primary text-sm">12%</span>
        </div>
      </div>

      <div>
      <div>
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1.5">Minimum payout</span>
        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-primary">500.00</span>
          <div className="text-green-600 cursor-pointer hover:text-green-700 transition-colors">
            <Edit2 size={14} />
          </div>
        </div>
      </div>
      </div>
    </Card>
  );
}
