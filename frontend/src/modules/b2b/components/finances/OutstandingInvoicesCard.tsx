import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { outstandingInvoices } from '@/modules/b2b/data/b2b-finances';
import { FileText, Download } from 'lucide-react';
import { cn } from '@/lib/utils';

export function OutstandingInvoicesCard() {
  return (
    <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden h-full">
      <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-[#FAFAFA]">
        <div>
          <h3 className="text-xl font-black text-black">Outstanding Invoices</h3>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Requires Action</p>
        </div>
        <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:text-black shadow-sm transition-all">
          <Download size={16} />
        </button>
      </div>

      <div className="p-4 flex flex-col gap-2">
        {outstandingInvoices.map((invoice, i) => (
          <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F0EEE5]/50 text-gray-400 flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                <FileText size={20} />
              </div>
              <div>
                <p className="font-bold text-black">{invoice.id}</p>
                <p className="text-xs text-gray-500 font-medium">Due: Net-30 Terms</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-black text-brand-maroon-dark text-lg mb-1">{invoice.amount}</p>
              <Badge variant="outline" className={cn(
                "border-none text-[9px] font-black uppercase tracking-widest px-2 py-0.5",
                invoice.status === 'Overdue' ? "bg-red-50 text-red-600" : "bg-[#FFF4E5] text-[#C28C2E]"
              )}>
                {invoice.status}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
