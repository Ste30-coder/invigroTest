'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Copy, Check } from 'lucide-react';
import { partnerQrData } from '@/modules/partner/data/partner-qr';

export function ShareLinkCard() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(partnerQrData.shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#F6F5F2] p-8 rounded-[1.5rem] mb-12">
      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">Share Unique Link</p>
      <div className="flex items-center gap-2 bg-white rounded-xl p-2 shadow-sm">
        <Input 
          value={partnerQrData.shareUrl}
          readOnly
          className="border-none bg-transparent h-12 font-medium text-gray-600 focus-visible:ring-0 focus-visible:ring-offset-0 px-4"
        />
        <Button 
          onClick={handleCopy}
          variant="secondary" 
          className="bg-[#E5E0D5] hover:bg-[#D5D0C5] text-brand-maroon-dark font-bold h-12 px-6 rounded-lg transition-colors"
        >
          {copied ? <Check size={16} className="mr-2" /> : <Copy size={16} className="mr-2" />}
          {copied ? 'Copied' : 'Copy Link'}
        </Button>
      </div>
    </div>
  );
}
