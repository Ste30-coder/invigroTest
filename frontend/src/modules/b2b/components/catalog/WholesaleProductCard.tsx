'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Minus, Plus } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface WholesaleProductCardProps {
  product: any;
}

export function WholesaleProductCard({ product }: WholesaleProductCardProps) {
  const [qty, setQty] = useState<number>(product.moq);

  const increase = () => setQty((q: number) => q + 5);
  const decrease = () => setQty((q: number) => Math.max(product.moq, q - 5));

  return (
    <Card className="flex flex-col border-none shadow-md rounded-[2rem] bg-white overflow-hidden group">
      <div className="relative h-64 bg-[#0A1A2F] w-full overflow-hidden">
        <Image 
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
        />
        <div className="absolute top-4 left-4 bg-[#C28C2E] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md z-10">
          MOQ: {product.moq} UNITS
        </div>
        <div className="absolute bottom-4 right-4 z-10">
          <Badge 
            className={cn(
              "px-3 py-1 font-bold text-[10px] uppercase tracking-widest border-none shadow-md",
              product.stock === 'In Stock' ? "bg-[#ECFDF5] text-green-700" : "bg-[#FFF4E5] text-[#C28C2E]"
            )}
          >
            <span className={cn("w-1.5 h-1.5 rounded-full mr-1.5 inline-block", product.stock === 'In Stock' ? 'bg-green-500' : 'bg-orange-500')}></span>
            {product.stock}
          </Badge>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-black text-brand-maroon-dark mb-2 leading-tight min-h-[3rem]">{product.name}</h3>
        <p className="text-xs text-gray-500 font-medium mb-6 line-clamp-2 leading-relaxed">{product.desc}</p>

        <div className="space-y-2 mb-6 flex-1">
          <div className="flex justify-between items-center text-xs font-medium text-gray-500">
            <span>Bronze (20-49)</span>
            <span className="font-bold text-black">{product.pricing.bronze}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-medium text-gray-500">
            <span>Silver (50-99)</span>
            <span className="font-bold text-black">{product.pricing.silver}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-bold text-green-700 bg-[#ECFDF5] px-2 py-1 -mx-2 rounded">
            <span>Gold (100-249)</span>
            <span>{product.pricing.gold}</span>
          </div>
          <div className="flex justify-between items-center text-xs font-medium text-gray-500">
            <span>Platinum (250+)</span>
            <span className="font-bold text-black">{product.pricing.platinum}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-auto">
          <div className="flex items-center bg-gray-100 rounded-xl p-1 shrink-0">
            <button type="button" onClick={decrease} className="w-8 h-10 flex items-center justify-center text-gray-500 hover:text-black hover:bg-white rounded-lg transition-colors">
              <Minus size={14} />
            </button>
            <span className="w-12 text-center text-sm font-black text-black">{qty}</span>
            <button type="button" onClick={increase} className="w-8 h-10 flex items-center justify-center text-gray-500 hover:text-black hover:bg-white rounded-lg transition-colors">
              <Plus size={14} />
            </button>
          </div>
          <Button className="flex-1 bg-brand-maroon-dark hover:bg-black text-white font-bold h-12 rounded-xl text-xs uppercase tracking-widest shadow-md">
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
}
