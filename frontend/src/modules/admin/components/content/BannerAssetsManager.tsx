'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { FileUp, Edit2 } from 'lucide-react';
import { bannerAssets } from '../../data/admin-content';
import { cn } from '@/lib/utils';

export function BannerAssetsManager() {
  const [assets, setAssets] = useState(bannerAssets);

  const toggleAsset = (id: number) => {
    setAssets(assets.map(asset => 
      asset.id === id ? { ...asset, active: !asset.active } : asset
    ));
  };

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest block mb-1">Marketing Operations</span>
          <h2 className="text-2xl font-black text-brand-maroon-dark tracking-tight mb-1">Banner Assets Manager</h2>
          <p className="text-xs text-gray-500 font-medium max-w-xl">Curate and deploy high-fidelity promotional visuals across the Organic Atelier ecosystem. Manage carousel priorities and placement tags.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white hover:bg-gray-50 text-gray-600 border-gray-200 font-bold px-4 py-2 h-auto rounded-xl shadow-sm text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
            12 Active Assets
          </Button>
          <Button className="bg-green-700 hover:bg-green-800 text-white font-bold px-4 py-2 h-auto rounded-xl shadow-lg shadow-green-700/20 text-xs">
            Publish Live
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card className="bg-white p-5 rounded-2xl border-2 border-dashed border-gray-200 shadow-sm flex flex-col items-center justify-center text-center hover:border-green-500 hover:bg-green-50/50 transition-colors cursor-pointer min-h-[240px]">
          <div className="bg-green-100 p-3 rounded-full mb-4">
            <FileUp size={20} className="text-green-600" />
          </div>
          <h3 className="text-lg font-black text-primary mb-1">Upload Asset</h3>
          <p className="text-[10px] text-gray-500 font-medium mb-4 px-4">Drag and drop high-resolution banners here. Supports JPG, PNG, and WebP (Max 12MB).</p>
          <Button className="bg-green-700 hover:bg-green-800 text-white font-bold px-6 py-2 h-auto rounded-lg text-xs">
            Browse Files
          </Button>
        </Card>

        {assets.slice(0, 2).map((asset) => (
          <Card key={asset.id} className="bg-white rounded-2xl border-none shadow-sm overflow-hidden flex flex-col relative group min-h-[240px]">
            <div className="h-32 bg-gray-100 relative overflow-hidden">
               {/* Image Placeholder */}
               <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black"></div>
               <div className="absolute top-3 left-3 flex gap-2">
                 <Badge className="bg-white/20 text-white border-none text-[7px] uppercase tracking-widest font-bold backdrop-blur-sm">{asset.type}</Badge>
                 <Badge className={cn("border-none text-[7px] uppercase tracking-widest font-bold backdrop-blur-sm", asset.active ? "bg-orange-500 text-white" : "bg-gray-500 text-white")}>
                   {asset.status}
                 </Badge>
               </div>
               <div className="absolute bottom-3 right-3 bg-white/20 p-1.5 rounded-full backdrop-blur-sm text-white cursor-pointer hover:bg-white/40 transition-colors">
                 <Edit2 size={12} />
               </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-black text-primary tracking-tight leading-tight">{asset.name}</h3>
                  <Switch checked={asset.active} onCheckedChange={() => toggleAsset(asset.id)} className="data-[state=checked]:bg-green-600 scale-90" />
                </div>
                <p className="text-[9px] text-gray-400 font-medium">Last updated: {asset.id === 1 ? '3 days ago' : '5 days ago'}</p>
              </div>
              
              <div className="flex justify-between items-center mt-4">
                {asset.expires ? (
                   <span className="text-[9px] font-bold text-orange-600 flex items-center gap-1">
                     <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                     Expires: {asset.expires}
                   </span>
                ) : (
                  <div className="flex -space-x-1.5">
                    <div className="w-5 h-5 rounded-full bg-orange-100 border border-white flex items-center justify-center text-[7px] font-bold text-orange-700">AB</div>
                    <div className="w-5 h-5 rounded-full bg-green-100 border border-white flex items-center justify-center text-[7px] font-bold text-green-700">MF</div>
                  </div>
                )}
                <span className="text-[9px] font-bold text-gray-500">Priority: {asset.priority}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
        {assets.slice(2).map((asset) => (
          <Card key={asset.id} className="bg-white rounded-2xl border-none shadow-sm overflow-hidden flex flex-col relative group min-h-[180px]">
            <div className="h-28 bg-gray-100 relative overflow-hidden flex items-center justify-center p-3">
               {/* Image Placeholder */}
               <div className="absolute inset-0 bg-gray-200"></div>
               <h2 className="text-xl font-black text-gray-300 relative z-10 tracking-widest uppercase">WHOLESALE</h2>
               <div className="absolute top-3 left-3 flex gap-2">
                 <Badge className="bg-white/80 text-gray-600 border-none text-[7px] uppercase tracking-widest font-bold backdrop-blur-sm">{asset.type}</Badge>
                 <Badge className={cn("border-none text-[7px] uppercase tracking-widest font-bold backdrop-blur-sm", asset.active ? "bg-orange-500 text-white" : "bg-gray-400 text-white")}>
                   {asset.status}
                 </Badge>
               </div>
               <div className="absolute bottom-3 right-3 bg-white p-1.5 rounded-full shadow-sm text-gray-600 cursor-pointer hover:bg-gray-50 transition-colors z-10">
                 <Edit2 size={12} />
               </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-base font-black text-primary tracking-tight leading-tight">{asset.name}</h3>
                  <Switch checked={asset.active} onCheckedChange={() => toggleAsset(asset.id)} className="data-[state=checked]:bg-green-600 scale-90" />
                </div>
                <p className="text-[9px] text-gray-400 font-medium">Last updated: 14 days ago</p>
              </div>
              
              <div className="flex justify-between items-center mt-4">
                {asset.requiresUpdate && (
                   <span className="text-[10px] font-bold text-red-600 flex items-center gap-1">
                     Requires Update
                   </span>
                )}
                <span className="text-[10px] font-bold text-gray-500">Priority: {asset.priority}</span>
              </div>
            </div>
          </Card>
        ))}

        <Card className="bg-green-700 text-white p-5 rounded-2xl border-none shadow-xl relative overflow-hidden md:col-span-2 flex flex-col justify-between min-h-[180px]">
          <div className="relative z-10 mb-4">
            <h3 className="text-lg font-black mb-1">Carousel Performance</h3>
            <p className="text-[10px] text-white/80 font-medium max-w-sm leading-relaxed">
              Your Hero banners are currently achieving a 14.2% CTR. Optimize asset 'Summer Wellness' for better conversion on mobile devices.
            </p>
          </div>
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <span className="text-[7px] font-bold text-white/60 uppercase tracking-widest block mb-0.5">IMPRESSIONS</span>
              <span className="text-xl font-black tracking-tight">24.8k</span>
            </div>
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <span className="text-[7px] font-bold text-white/60 uppercase tracking-widest block mb-0.5">CLICKS</span>
              <span className="text-xl font-black tracking-tight">3.5k</span>
            </div>
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <span className="text-[7px] font-bold text-white/60 uppercase tracking-widest block mb-0.5">CONVERSIONS</span>
              <span className="text-xl font-black tracking-tight">892</span>
            </div>
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm">
              <span className="text-[7px] font-bold text-white/60 uppercase tracking-widest block mb-0.5">BOUNCE RATE</span>
              <span className="text-xl font-black tracking-tight">2.4%</span>
            </div>
          </div>
          {/* Decorative */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        </Card>
      </div>
    </div>
  );
}
