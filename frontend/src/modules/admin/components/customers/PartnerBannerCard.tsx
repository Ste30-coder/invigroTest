import React from 'react'
import { Card } from '@/components/ui/card'
import Image from 'next/image'
import { partnerStats } from '../../data/admin-customers'

export function PartnerBannerCard() {
  return (
    <Card className="border-none shadow-2xl rounded-[2rem] overflow-hidden relative min-h-[450px] flex flex-col justify-end p-12 bg-black h-full group">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image 
          src="/images/home/about_vision_process_1776403299233.png" 
          alt="B2B Infrastructure" 
          fill 
          className="object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 space-y-6">
        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter leading-none max-w-md">
          Empowering Our Premium Partners
        </h2>
        <p className="text-gray-300 text-sm font-medium max-w-sm leading-relaxed">
          Our B2B platform ensures that our artisan pet food reaches every corner of the nation through high-trust professional networks.
        </p>

        <div className="flex gap-6 pt-4">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col gap-1 min-w-[160px]">
             <span className="text-2xl font-black text-white">{partnerStats.weeklyVolume}</span>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Weekly Volume</span>
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex flex-col gap-1 min-w-[160px]">
             <span className="text-2xl font-black text-white">{partnerStats.paymentRating}</span>
             <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Payment Rating</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
