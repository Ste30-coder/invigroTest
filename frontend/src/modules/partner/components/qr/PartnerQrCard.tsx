import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, CloudDownload } from 'lucide-react';
import { partnerQrData } from '@/modules/partner/data/partner-qr';
import Image from 'next/image';

export function PartnerQrCard() {
  return (
    <div className="flex flex-col gap-6">
      <Card className="p-8 md:p-12 border-none shadow-sm rounded-[2rem] bg-white flex flex-col items-center text-center">
        <div className="bg-brand-maroon-dark text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-md mb-8 shadow-sm flex items-center gap-2">
          <QrIcon /> OFFICIAL PARTNER QR
        </div>
        
        <div className="w-64 h-64 relative border-[12px] border-black rounded-xl mb-8 p-3 shadow-md bg-white">
          <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMCAwaDEwdjEwSDB6bTIwIDBoMTB2MTBIMjB6bTQwIDBoMTB2MTBINDB6bTYwIDBoMTB2MTBINjB6TTAgMjBoMTB2MTBIMHptMjAgMGgxMHYxMEgyMHptNDAgMGgxMHYxMEg0MHptNjAgMGgxMHYxMEg2MHoiIGZpbGw9IiMwMDAiLz48L3N2Zz4=')] opacity-80" style={{ backgroundSize: '12px 12px' }}></div>
          <div className="absolute bottom-4 left-0 right-0 text-center bg-white px-2 py-1 mx-2">
            <p className="text-[10px] font-black tracking-widest uppercase text-black">SCAN TO UNLOCK</p>
          </div>
        </div>

        <h3 className="text-2xl font-black text-brand-maroon-dark mb-2">Atelier {partnerQrData.partnerId}</h3>
        <p className="text-gray-500 font-medium text-sm max-w-[200px]">
          Scan to unlock premium wellness benefits and exclusive referrals.
        </p>
      </Card>

      <div className="grid grid-cols-2 gap-4">
        <Card className="py-4 px-2 border-none shadow-sm rounded-2xl bg-white flex items-center justify-center gap-3">
          <CheckCircle2 size={20} className="text-brand-maroon-dark" />
          <span className="text-xs font-bold leading-tight">Verified High-<br/>Res</span>
        </Card>
        <Card className="py-4 px-2 border-none shadow-sm rounded-2xl bg-white flex items-center justify-center gap-3">
          <CloudDownload size={20} className="text-brand-maroon-dark" />
          <span className="text-xs font-bold leading-tight">Ready to<br/>Print</span>
        </Card>
      </div>
    </div>
  );
}

function QrIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <rect width="5" height="5" x="3" y="3" rx="1" />
      <rect width="5" height="5" x="16" y="3" rx="1" />
      <rect width="5" height="5" x="3" y="16" rx="1" />
      <path d="M21 16h-3a2 2 0 0 0-2 2v3" />
      <path d="M21 21v.01" />
      <path d="M12 7v3a2 2 0 0 1-2 2H7" />
      <path d="M3 12h.01" />
      <path d="M12 3h.01" />
      <path d="M12 16v.01" />
      <path d="M16 12h1" />
      <path d="M21 12v.01" />
      <path d="M12 21v-1" />
    </svg>
  );
}
