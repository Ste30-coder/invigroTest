'use client';

import React from 'react';
import { TableCell, TableRow } from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { MoreVertical } from 'lucide-react';
import { InventoryProduct } from '../../data/admin-products';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface InventoryRowProps {
  product: InventoryProduct;
}

export function InventoryRow({ product }: InventoryRowProps) {
  const stockPercentage = (product.stock / product.maxStock) * 100;
  
  return (
    <TableRow className="hover:bg-gray-50/50 border-gray-100 group">
      <TableCell className="py-3">
        <Checkbox className="rounded-md border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary scale-90" />
      </TableCell>
      
      <TableCell className="py-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gray-100 overflow-hidden relative border border-gray-100 shadow-sm">
             <Image 
                src={product.image} 
                alt={product.name}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
             />
          </div>
          <div className="space-y-0.5">
            <h4 className="font-black text-xs text-primary tracking-tight leading-none">{product.name}</h4>
            <p className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">SKU: {product.sku}</p>
          </div>
        </div>
      </TableCell>
      
      <TableCell className="py-3">
        <Badge variant="secondary" className="bg-brand-sage-light text-primary border-none rounded-full px-2.5 py-0.5 font-bold text-[9px] uppercase tracking-wider">
          {product.category}
        </Badge>
      </TableCell>
      
      <TableCell className="py-3 font-bold text-xs text-gray-500">
        {product.variants}
      </TableCell>
      
      <TableCell className="py-3">
        <div className="w-24 space-y-1.5">
          <div className="flex justify-between items-center px-0.5">
            <span className="font-black text-[10px] text-primary">{product.stock}</span>
          </div>
          <Progress 
            value={stockPercentage} 
            className={cn(
              "h-1",
              product.stock < 20 ? "bg-red-100" : "bg-green-100"
            )}
          />
        </div>
      </TableCell>
      
      <TableCell className="py-3 font-black text-xs text-primary">
        ${product.price.toFixed(2)}
      </TableCell>
      
      <TableCell className="py-3">
        <div className="flex items-center gap-2">
          <div className={cn(
            "w-1.5 h-1.5 rounded-full",
            product.status === 'Active' ? "bg-green-500" :
            product.status === 'Draft' ? "bg-orange-500" : "bg-gray-400"
          )} />
          <span className={cn(
            "text-[10px] font-bold",
            product.status === 'Active' ? "text-green-600" :
            product.status === 'Draft' ? "text-orange-600" : "text-gray-400"
          )}>
            {product.status}
          </span>
        </div>
      </TableCell>
      
      <TableCell className="py-3 text-right">
        <Button variant="ghost" size="icon" className="text-gray-400 hover:text-primary transition-colors h-8 w-8">
          <MoreVertical size={16} />
        </Button>
      </TableCell>
    </TableRow>
  );
}
