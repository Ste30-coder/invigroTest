import React from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { QrCode, Printer, FileText } from 'lucide-react'
import Image from 'next/image'
import { Label } from '@/components/ui/label'
import { partnerGeneratedCard } from '../../data/admin-partners'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function PartnerStatusCard() {
  return (
    <Card className="border-none bg-primary rounded-3xl overflow-hidden flex flex-col min-h-[72%] relative shadow-2xl">
      {/* Background Watermark */}
      <div className="absolute top-6 right-6 opacity-[0.03] pointer-events-none w-64 h-32">
        <Image
          src="/images/logo.webp"
          alt="Watermark"
          fill
          className="object-contain brightness-0 invert"
        />
      </div>

      <div className="p-6 space-y-6 relative z-10">
        <div className="space-y-3">
          <div className="flex flex-col gap-2">
            <Label className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em]">Partner Status</Label>
            <div className="h-14 relative w-38">
              <Image
                src="/images/logo.webp"
                alt="Invigro"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
          </div>
          <Badge className="bg-[#10B981] hover:bg-[#10B981] text-white font-bold px-3 py-1 rounded-full text-[9px] border-none uppercase tracking-widest">
            {partnerGeneratedCard.status}
          </Badge>
        </div>

        {/* QR Section */}
        <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center gap-6 shadow-inner">
          <div className="bg-white p-4 rounded-xl shadow-xl transform hover:scale-105 transition-transform cursor-pointer">
            <div className="relative w-32 h-32">
              <QrCode size={128} className="text-black" />
            </div>
          </div>

          <div className="text-center space-y-1">
            <h4 className="text-2xl font-black text-white tracking-tight">{partnerGeneratedCard.id}</h4>
            <Label className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Unique Partner Identifier</Label>
          </div>
        </div>

        {/* Printable Asset Card */}
        <div className="bg-black/20 border border-white/5 rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-3 text-white">
            <Printer size={18} className="text-white/60" />
            <span className="font-bold text-sm">Printable PDF Standee</span>
          </div>

          <div className="relative h-24 bg-black/40 rounded-2xl overflow-hidden group cursor-pointer border border-white/5">
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm z-10">
              <Button variant="ghost" className="text-white font-bold text-xs uppercase tracking-widest border border-white/20 rounded-full px-6 py-2 h-auto hover:bg-white/10">
                Preview Asset
              </Button>
            </div>
            {/* Mock Asset Image */}
            <div className="absolute inset-0 opacity-40">
              <Image
                src="/images/home/about_vision_process_1776403299233.png"
                alt="Asset Preview"
                fill
                className="object-cover grayscale"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
