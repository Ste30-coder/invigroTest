'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { FileText } from 'lucide-react';

export function GSTComplianceCard() {
  const [intraState, setIntraState] = useState(true);
  const [interState, setInterState] = useState(true);

  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm h-full flex flex-col">
      <div className="flex items-center gap-2.5 mb-5">
        <div className="text-green-700">
          <FileText size={18} />
        </div>
        <h3 className="text-base font-black text-primary tracking-tight">GST Compliance</h3>
      </div>

      <div className="bg-green-50 p-3.5 rounded-xl flex items-center justify-between mb-6 border border-green-100">
        <span className="font-bold text-xs text-green-900">Pet Food GST</span>
        <span className="font-black text-base text-green-700">18%</span>
      </div>

      <div className="flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tax Itemization</span>
          <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest cursor-pointer hover:underline">Toggle</span>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-primary">Intra-state (CGST+SGST)</span>
            <Checkbox checked={intraState} onCheckedChange={(c) => setIntraState(c as boolean)} className="data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark h-3.5 w-3.5" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-primary">Inter-state (IGST)</span>
            <Checkbox checked={interState} onCheckedChange={(c) => setInterState(c as boolean)} className="data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark h-3.5 w-3.5" />
          </div>
        </div>
      </div>
    </Card>
  );
}
