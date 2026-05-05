'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, QrCode } from 'lucide-react';
import Image from 'next/image';

export function LiveQrCard() {
  return (
    <Card className="p-8 border-none shadow-sm rounded-2xl bg-[#FDFBF7] h-full flex flex-col">
      <div className="mb-8">
        <h3 className="text-xl font-black text-brand-maroon-dark tracking-tight">Live QR Code</h3>
        <p className="text-sm font-medium text-gray-500 max-w-[250px] mt-2 leading-relaxed">Your primary referral gateway at 'The Organic Atelier' storefront.</p>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center mb-8">
        <div className="relative group">
          {/* Subtle Glow Background */}
          <div className="absolute inset-0 bg-brand-maroon/10 blur-3xl rounded-full scale-75 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          
          <div className="relative bg-white p-6 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-100 transition-transform duration-500 hover:scale-105">
            <div className="w-48 h-48 relative overflow-hidden rounded-xl">
              <Image 
                src="/images/partner/qr-code.png" 
                alt="Partner QR Code"
                fill
                className="object-contain"
                priority
              />
            </div>
            
            {/* Branding badge in QR center (simulated by overlay if needed, but our generated image has it) */}
          </div>
          
          <div className="mt-6 text-center">
             <div className="inline-flex items-center gap-2 bg-brand-maroon/5 border border-brand-maroon/10 px-4 py-1.5 rounded-full">
                <QrCode size={12} className="text-brand-maroon" />
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-maroon">Scan to open partner menu</span>
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white/50 p-4 rounded-xl border border-gray-50">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Last Scan</p>
          <p className="font-bold text-black text-sm">2 mins ago</p>
        </div>
        <div className="bg-white/50 p-4 rounded-xl border border-gray-50">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400 mb-1">Location</p>
          <p className="font-bold text-black text-sm">Mumbai East</p>
        </div>
      </div>

      <Button className="w-full bg-brand-maroon hover:bg-brand-maroon-dark text-white h-14 rounded-xl font-bold shadow-xl shadow-brand-maroon/10 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-98">
        <Download size={18} />
        Download Asset
      </Button>
    </Card>
  );
}
