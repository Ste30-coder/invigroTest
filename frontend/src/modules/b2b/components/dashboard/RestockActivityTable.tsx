import React from 'react';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { restockActivity } from '@/modules/b2b/data/b2b-dashboard';
import Image from 'next/image';
import { ArrowRight, Package } from 'lucide-react';

export function RestockActivityTable() {
  return (
    <Card className="border-none shadow-sm rounded-2xl bg-[#FDFBF7] overflow-hidden mt-6 mb-12">
      <div className="p-8 border-b border-gray-100 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-black text-black">Recent Restock Activity</h3>
          <p className="text-sm font-medium text-gray-500 mt-1">Track your latest wholesale shipments and inventory status.</p>
        </div>
        <button className="text-sm font-bold text-green-700 hover:text-black flex items-center gap-1 transition-colors">
          View All Shipments <ArrowRight size={16} />
        </button>
      </div>

      <div className="bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-[#FAFAFA] hover:bg-[#FAFAFA] border-y border-gray-100">
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-500 py-4 px-8">Item Details</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-500 py-4">Order ID</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-500 py-4">Quantity</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-500 py-4">Status</TableHead>
              <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-500 py-4 text-right px-8">Arrival Est.</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {restockActivity.map((row, i) => (
              <TableRow key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
                <TableCell className="py-4 px-8">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded bg-gray-100 border border-gray-200 overflow-hidden relative shrink-0">
                      <Image src={row.image} alt={row.name} fill className="object-cover" />
                    </div>
                    <div>
                      <div className="font-bold text-black">{row.name}</div>
                      <div className="text-[10px] text-gray-500 font-medium">Organic Nutrient Core (5kg)</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-gray-500">{row.sku}</TableCell>
                <TableCell className="font-bold text-black">{row.quantity}</TableCell>
                <TableCell>
                  <Badge 
                    variant="outline" 
                    className={
                      row.status === 'In Transit' 
                        ? "bg-brand-maroon-dark text-white border-none px-3 py-1 font-bold shadow-sm rounded-full text-[10px] uppercase tracking-wider"
                        : row.status === 'Processing'
                        ? "bg-brand-maroon/80 text-white border-none px-3 py-1 font-bold shadow-sm rounded-full text-[10px] uppercase tracking-wider"
                        : "bg-gray-100 text-gray-600 border-none px-3 py-1 font-bold shadow-sm rounded-full text-[10px] uppercase tracking-wider"
                    }
                  >
                    {row.status === 'In Transit' && <Package size={10} className="mr-1.5" />}
                    {row.status === 'Processing' && <svg className="w-2.5 h-2.5 mr-1.5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>}
                    {row.status === 'Delivered' && <svg className="w-2.5 h-2.5 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>}
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right px-8 text-sm font-medium text-gray-600">
                  {row.date}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
