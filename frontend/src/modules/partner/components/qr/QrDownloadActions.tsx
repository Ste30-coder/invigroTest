import React from 'react';
import { Button } from '@/components/ui/button';
import { Image as ImageIcon, FileText } from 'lucide-react';

export function QrDownloadActions() {
  return (
    <div className="space-y-4 mb-10">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Primary Download Actions</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button className="h-auto py-6 px-4 bg-brand-maroon-dark hover:bg-black text-white rounded-[1rem] shadow-xl shadow-brand-maroon-dark/20 transition-all flex items-center justify-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <ImageIcon size={20} />
          </div>
          <div className="text-left">
            <div className="font-bold">Download PNG</div>
            <div className="text-xs text-white/80 font-medium">(High-Res)</div>
          </div>
        </Button>

        <Button className="h-auto py-6 px-4 bg-brand-maroon hover:bg-brand-maroon-dark text-white rounded-[1rem] shadow-xl shadow-brand-maroon/20 transition-all flex items-center justify-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
            <FileText size={20} />
          </div>
          <div className="text-left">
            <div className="font-bold">Download PDF</div>
            <div className="text-xs text-white/80 font-medium">Standee</div>
          </div>
        </Button>
      </div>
    </div>
  );
}
