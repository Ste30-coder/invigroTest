import React from 'react';
import { CreditUtilizationCard } from '@/modules/b2b/components/finances/CreditUtilizationCard';
import { OutstandingInvoicesCard } from '@/modules/b2b/components/finances/OutstandingInvoicesCard';
import { RecentPaymentsCard } from '@/modules/b2b/components/finances/RecentPaymentsCard';
import { Badge } from '@/components/ui/badge';
import { Diamond } from 'lucide-react';

export const metadata = {
  title: 'Finances | Wholesale Portal',
  description: 'Overview of your enterprise wholesale credit and outstanding payments.',
};

export default function B2BFinancesPage() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-black text-brand-maroon-dark tracking-tight">Invoice & Credit Management</h2>
          <p className="text-gray-600 font-medium mt-2 max-w-xl leading-relaxed text-sm">
            Overview of your enterprise wholesale credit and outstanding payments.
          </p>
        </div>
        
        <Badge className="bg-black hover:bg-gray-800 text-white border-none px-4 py-2 text-xs font-bold shadow-md rounded-xl flex items-center gap-2">
          <Diamond size={14} className="text-[#E5E0D5]" /> Platinum Tier Partner
        </Badge>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-7/12">
          <CreditUtilizationCard />
        </div>
        <div className="lg:w-5/12 flex flex-col gap-8">
          <div className="flex-1">
            <OutstandingInvoicesCard />
          </div>
          <div>
            <RecentPaymentsCard />
          </div>
        </div>
      </div>
    </div>
  );
}
