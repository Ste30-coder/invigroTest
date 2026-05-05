import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { earningsData } from '@/modules/partner/data/partner-earnings';
import { Wallet, TrendingUp, CreditCard } from 'lucide-react';

export function EarningsOverview() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
      <Card className="lg:col-span-2 p-8 md:p-12 border-none shadow-xl rounded-[2rem] bg-brand-maroon-dark text-white relative overflow-hidden flex flex-col justify-between min-h-[280px]">
        <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
          <Wallet size={24} className="text-white/80" />
        </div>
        
        <div>
          <p className="text-sm font-medium text-white/80 mb-2">Current Pending Balance</p>
          <h3 className="text-5xl md:text-7xl font-black text-[#ECFDF5] tracking-tight">{earningsData.currentPendingBalance}</h3>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-8">
          <Button className="bg-brand-maroon hover:bg-brand-maroon/80 text-white border border-white/10 font-bold px-8 py-6 rounded-xl shadow-lg transition-all uppercase tracking-widest text-xs">
            Request Payout
          </Button>
          <p className="text-xs text-white/60 font-medium max-w-xs leading-relaxed">
            * Minimum threshold for withdrawal is ₹{earningsData.minimumThreshold}. Your account is eligible.
          </p>
        </div>
      </Card>

      <div className="flex flex-col gap-6">
        <Card className="p-8 border-none shadow-sm rounded-[2rem] bg-[#FFF4E5] flex-1 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#C28C2E]/10 rounded-full"></div>
          <p className="text-[10px] font-bold text-[#C28C2E] uppercase tracking-widest mb-2">Total Life Earnings</p>
          <h4 className="text-3xl font-black text-brand-maroon-dark mb-4">{earningsData.totalLifeEarnings}</h4>
          <div className="inline-flex items-center gap-1.5 bg-[#ECFDF5] text-green-700 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
            <TrendingUp size={12} />
            {earningsData.earningsTrend}
          </div>
        </Card>

        <Card className="p-8 border-none shadow-sm rounded-[2rem] bg-gray-50/80 flex-1 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Payment Method</p>
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-black text-black flex items-center gap-2">
                {earningsData.paymentMethod}
              </h4>
              <button className="text-[10px] font-bold text-green-600 hover:text-green-800 uppercase tracking-widest transition-colors">
                Change
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
