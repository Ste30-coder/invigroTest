'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { quickOrderItems } from '@/modules/b2b/data/b2b-quick-order';
import { List, Trash2, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export function QuickOrderEntry() {
  const [items, setItems] = useState(quickOrderItems);

  return (
    <Card className="border-none shadow-sm rounded-3xl bg-[#FDFBF7] p-8 mb-6">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="text-brand-maroon-dark"><List size={20} /></div>
          <h3 className="text-xl font-black text-brand-maroon-dark">Item Entry</h3>
        </div>
        <div className="bg-[#E5E0D5]/50 px-4 py-1.5 rounded-full text-[10px] font-bold text-gray-600 uppercase tracking-widest">
          Row Count: {items.length + 2}
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-12 gap-4 px-4 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <div className="col-span-7">SKU / Product Name</div>
          <div className="col-span-2 text-center">Qty</div>
          <div className="col-span-2 text-right">Unit Price</div>
          <div className="col-span-1"></div>
        </div>

        {items.map((item, i) => (
          <div key={i} className="relative group">
            {item.lowStock && (
              <Badge className="absolute -top-3 left-4 z-10 bg-[#C28C2E] hover:bg-[#C28C2E] text-white text-[8px] font-black uppercase tracking-widest px-2 py-0.5 shadow-sm border-none">Low Stock</Badge>
            )}
            <div className={cn(
              "grid grid-cols-12 gap-4 items-center bg-[#E5E0D5]/30 rounded-2xl p-2 pr-4 transition-all hover:bg-[#E5E0D5]/50",
              item.lowStock && "ring-1 ring-[#C28C2E]/30"
            )}>
              <div className="col-span-7">
                <Input defaultValue={`${item.sku} (${item.name})`} className="bg-transparent border-transparent h-12 font-medium text-gray-700 shadow-none focus-visible:ring-0" />
              </div>
              <div className="col-span-2">
                <Input type="number" defaultValue={item.qty} className="bg-white border-transparent h-12 font-bold text-center shadow-sm rounded-xl focus-visible:ring-brand-maroon-dark/20" />
              </div>
              <div className="col-span-2 text-right font-black text-green-700 text-lg">
                {item.price}
              </div>
              <div className="col-span-1 flex justify-end">
                <button className="text-gray-400 hover:text-red-500 transition-colors p-2">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Empty placeholder row */}
        <div className="grid grid-cols-12 gap-4 items-center bg-transparent border-2 border-dashed border-gray-200 rounded-2xl p-2 pr-4">
          <div className="col-span-7">
            <Input placeholder="Start typing SKU or Product Name..." className="bg-transparent border-transparent h-12 font-medium text-gray-400 shadow-none focus-visible:ring-0 placeholder:text-gray-400" />
          </div>
          <div className="col-span-2">
            <div className="h-12 flex items-center justify-center font-bold text-gray-400">0</div>
          </div>
          <div className="col-span-2 text-right font-medium text-gray-400">
            --.--
          </div>
          <div className="col-span-1"></div>
        </div>
      </div>

      <button className="mt-6 flex items-center gap-2 text-sm font-bold text-brand-maroon-dark hover:text-black transition-colors px-2 py-1">
        <PlusCircle size={16} /> Add Another Row
      </button>
    </Card>
  );
}
