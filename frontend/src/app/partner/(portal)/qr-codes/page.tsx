import React from 'react';
import Link from 'next/link';
import { PartnerQrCard } from '@/modules/partner/components/qr/PartnerQrCard';
import { QrDownloadActions } from '@/modules/partner/components/qr/QrDownloadActions';
import { ShareLinkCard } from '@/modules/partner/components/qr/ShareLinkCard';
import { Store, Mail, Lightbulb } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { partnerQrData } from '@/modules/partner/data/partner-qr';

export const metadata = {
  title: 'QR Code Assets | Partner Portal',
  description: 'Download and share your unique partner QR code.',
};

export default function PartnerQrPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <p className="text-sm font-medium text-gray-500">
          <Link href="/partner/dashboard" className="hover:text-black transition-colors">Dashboard</Link>
          <span className="mx-2">&gt;</span>
          <span className="font-bold text-black">QR Code Assets</span>
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 xl:gap-20 mb-16">
        <div className="lg:w-[400px] shrink-0">
          <PartnerQrCard />
        </div>

        <div className="flex-1 pt-4">
          <h1 className="text-4xl md:text-5xl font-black text-black mb-6 tracking-tight">
            Expand your <span className="text-brand-maroon italic font-medium">Circle.</span>
          </h1>
          <p className="text-gray-600 text-lg font-medium leading-relaxed max-w-xl mb-12">
            Your unique QR code is the fastest bridge between your clients and the Invigro wellness ecosystem. Download, print, or share instantly.
          </p>

          <QrDownloadActions />
          <ShareLinkCard />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <div className="w-10 h-10 rounded-full bg-[#FFF4E5] text-[#C28C2E] flex items-center justify-center mb-4">
                <Store size={18} />
              </div>
              <h4 className="text-sm font-bold text-black mb-2">At Your Counter</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Place the A5 PDF standee at checkout. Clients scan to receive a first-time discount while you earn credits.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 rounded-full bg-[#ECFDF5] text-green-700 flex items-center justify-center mb-4">
                <Mail size={18} />
              </div>
              <h4 className="text-sm font-bold text-black mb-2">Digital Outreach</h4>
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                Include the PNG in your weekly newsletters or embed it in your Instagram stories to track digital conversions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Strip */}
      <div className="bg-[#F0EEE5]/50 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400">
            <Lightbulb size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-black">Need a custom size?</h4>
            <p className="text-xs text-gray-500 font-medium">Contact our partner success team for bespoke dimensions.</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex -space-x-3">
            <Avatar className="w-8 h-8 border-2 border-[#F0EEE5]">
              <AvatarFallback className="bg-gray-200">A</AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-[#F0EEE5]">
              <AvatarFallback className="bg-gray-300">B</AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-[#F0EEE5]">
              <AvatarFallback className="bg-gray-400">C</AvatarFallback>
            </Avatar>
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
            Joined by {partnerQrData.stats.joinedThisMonth} partners this month
          </span>
        </div>
      </div>
    </div>
  );
}
