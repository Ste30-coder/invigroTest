import React from 'react';
import { QuickOrderEntry } from '@/modules/b2b/components/quick-order/QuickOrderEntry';
import { BulkUploadCard } from '@/modules/b2b/components/quick-order/BulkUploadCard';
import { QuickOrderSummary } from '@/modules/b2b/components/quick-order/QuickOrderSummary';

export const metadata = {
  title: 'Quick Order Pad | Wholesale Portal',
  description: 'Efficient procurement for verified wholesale partners.',
};

export default function B2BQuickOrderPage() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-8">
        <span className="text-brand-maroon-dark text-[10px] font-bold uppercase tracking-widest">B2B Procurement</span>
        <h2 className="text-3xl md:text-4xl font-black text-brand-maroon-dark mt-1 tracking-tight">Quick Order Pad</h2>
        <p className="text-gray-600 font-medium mt-2 max-w-xl leading-relaxed text-sm">
          Efficient procurement for verified wholesale partners. Add items manually or use bulk upload tools.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="lg:w-2/3">
          <QuickOrderEntry />
          <BulkUploadCard />
        </div>
        <div className="lg:w-1/3">
          <QuickOrderSummary />
        </div>
      </div>
    </div>
  );
}
