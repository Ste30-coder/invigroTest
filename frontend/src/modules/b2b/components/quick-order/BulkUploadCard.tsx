import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CloudUpload, FileQuestion, Download } from 'lucide-react';

export function BulkUploadCard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="border-2 border-dashed border-[#E5E0D5] shadow-none rounded-3xl bg-[#FAFAFA] flex flex-col items-center justify-center p-8 text-center hover:border-brand-maroon/30 hover:bg-[#FDFBF7] transition-all cursor-pointer">
        <div className="w-14 h-14 rounded-full bg-white shadow-sm flex items-center justify-center text-brand-maroon-dark mb-4">
          <CloudUpload size={24} />
        </div>
        <h3 className="text-lg font-black text-black mb-1">Bulk CSV Upload</h3>
        <p className="text-xs font-medium text-gray-500 mb-6 max-w-[200px] leading-relaxed">
          Drag and drop your spreadsheet here or
        </p>
        <Button variant="outline" className="bg-white border-gray-200 text-brand-maroon-dark hover:bg-brand-maroon-dark hover:text-white font-bold px-8 h-12 rounded-xl shadow-sm transition-all">
          Browse Files
        </Button>
      </Card>

      <Card className="border-none shadow-sm rounded-3xl bg-[#F0EEE5]/50 flex flex-col justify-center p-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-[#C28C2E]"><FileQuestion size={20} /></div>
          <h3 className="text-lg font-black text-[#C28C2E]">Need a Template?</h3>
        </div>
        <p className="text-xs font-medium text-gray-600 mb-6 max-w-[220px] leading-relaxed">
          Ensure your CSV format matches our portal's requirements for instant processing.
        </p>
        <button className="flex items-center gap-2 text-xs font-bold text-[#C28C2E] hover:text-black transition-colors group">
          <Download size={16} className="group-hover:-translate-y-0.5 transition-transform" /> Download_Bulk_Order_Template.csv
        </button>
      </Card>
    </div>
  );
}
