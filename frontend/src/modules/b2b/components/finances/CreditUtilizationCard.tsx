import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { financeOverview } from '@/modules/b2b/data/b2b-finances';
import { CreditCard, Download, ArrowRight, ShieldCheck } from 'lucide-react';

export function CreditUtilizationCard() {
  return (
    <div className="flex flex-col gap-6 h-full">
      <Card className="p-8 border-none shadow-sm rounded-3xl bg-white relative overflow-hidden">
        <h3 className="text-xl font-black text-black mb-6">Credit Limit Utilization</h3>
        
        <div className="flex items-center gap-8 mb-6">
          <div className="relative w-24 h-24 shrink-0">
            {/* Simple CSS Donut Chart */}
            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
              <path
                className="text-gray-100"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="text-[#C28C2E]"
                strokeDasharray={`${financeOverview.utilization}, 100`}
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="4"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-lg font-black text-black">{financeOverview.utilization}%</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">In Use</p>
            <p className="text-2xl font-black text-black mb-2">{financeOverview.usedCredit}</p>
            <p className="text-[10px] font-bold text-gray-400">Total Credit Line: {financeOverview.totalCredit}</p>
          </div>
        </div>
      </Card>

      <Card className="flex-1 p-8 md:p-12 border-none shadow-xl rounded-[2rem] bg-brand-maroon-dark text-white relative overflow-hidden flex flex-col justify-between min-h-[300px]">
        <div className="absolute top-8 right-8 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
          <CreditCard size={24} className="text-white/80" />
        </div>
        
        <div>
          <p className="text-sm font-medium text-white/80 mb-2">Available to Pay</p>
          <h3 className="text-5xl md:text-6xl font-black text-[#ECFDF5] tracking-tight">{financeOverview.availableToPay}</h3>
        </div>

        <div className="mt-8 space-y-6">
          <p className="text-sm text-white/80 font-medium max-w-sm leading-relaxed bg-white/10 p-4 rounded-xl border border-white/10">
            Your next scheduled payment is due in <span className="font-bold text-white">{financeOverview.nextPaymentDays} days</span> to maintain your Platinum tier credit terms.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="bg-[#C28C2E] hover:bg-[#A87926] text-white font-bold h-12 px-6 rounded-xl shadow-lg transition-all text-sm">
              Pay Outstanding Balance <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 h-12 px-6 rounded-xl font-bold transition-all text-sm">
              <Download size={16} className="mr-2" /> Download Statements
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
