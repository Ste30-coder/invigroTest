import React from 'react';
import { Card } from '@/components/ui/card';
import { recentPayments } from '@/modules/b2b/data/b2b-finances';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export function RecentPaymentsCard() {
  return (
    <Card className="border-none shadow-sm rounded-3xl bg-[#FDFBF7] overflow-hidden">
      <div className="p-6 border-b border-[#E5E0D5]/50 flex justify-between items-center">
        <h3 className="text-lg font-black text-black">Recent Payments</h3>
        <button className="text-[10px] font-bold text-green-700 hover:text-black uppercase tracking-widest flex items-center gap-1 transition-colors">
          Ledger <ArrowUpRight size={12} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-2">
        {recentPayments.map((payment, i) => (
          <div key={i} className="flex items-center justify-between p-3">
            <div className="flex items-center gap-3">
              <CheckCircle2 size={16} className="text-green-600" />
              <span className="text-sm font-bold text-gray-700">{payment.type}</span>
            </div>
            <span className="font-black text-green-700">{payment.amount}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
