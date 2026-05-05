import React from 'react';
import { EarningsOverview } from '@/modules/partner/components/earnings/EarningsOverview';
import { PayoutHistoryTable } from '@/modules/partner/components/earnings/PayoutHistoryTable';
import { Calendar, Info } from 'lucide-react';
import { earningsData } from '@/modules/partner/data/partner-earnings';

export const metadata = {
  title: 'Earnings & Payouts | Partner Portal',
  description: 'View your partner earnings, request payouts, and track history.',
};

export default function PartnerEarningsPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <span className="text-brand-maroon-dark text-[10px] font-bold uppercase tracking-widest">Financial Overview</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-maroon-dark mt-1">Earnings & Payouts</h2>
        </div>
        
        <div className="bg-[#FFF8E7] border-l-4 border-[#C28C2E] px-6 py-3 rounded-r-xl flex items-center gap-4">
          <Calendar size={20} className="text-[#C28C2E]" />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#C28C2E]/80">Last Payout Date</p>
            <p className="font-black text-brand-maroon-dark">{earningsData.lastPayoutDate}</p>
          </div>
        </div>
      </div>

      <EarningsOverview />
      <PayoutHistoryTable />

      <div className="bg-[#F0EEE5]/30 rounded-2xl p-6 flex gap-4">
        <div className="mt-0.5 shrink-0">
          <Info size={18} className="text-gray-400" />
        </div>
        <p className="text-xs text-gray-500 font-medium leading-relaxed max-w-4xl">
          All payouts are processed within 3-5 business days of the request. Ensure your tax documentation and banking details are up to date in the <span className="text-green-700 font-bold cursor-pointer hover:underline">Settings</span> tab to avoid processing delays. Payouts are subject to our standard partner agreement terms.
        </p>
      </div>
    </div>
  );
}
