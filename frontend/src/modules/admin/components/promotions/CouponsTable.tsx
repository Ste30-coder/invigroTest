import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Filter, Download } from 'lucide-react';
import { coupons } from '../../data/admin-promotions';
import { cn } from '@/lib/utils';

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-brand-maroon-dark text-white';
    case 'Paused': return 'bg-gray-100 text-gray-500';
    case 'Expired': return 'bg-red-100 text-red-600';
    default: return 'bg-gray-100 text-gray-600';
  }
};

const getStatusDot = (status: string) => {
  switch (status) {
    case 'Active': return 'bg-brand-maroon-dark';
    case 'Paused': return 'bg-gray-400';
    case 'Expired': return 'bg-red-500';
    default: return 'bg-gray-400';
  }
};

export function CouponsTable() {
  return (
    <Card className="bg-white rounded-2xl border-none shadow-sm overflow-hidden h-full flex flex-col">
      <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 gap-3">
        <h2 className="text-lg font-black text-primary tracking-tight">Active & Pending Coupons</h2>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-gray-600 hover:bg-gray-50">
            <Filter size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-gray-600 hover:bg-gray-50">
            <Download size={16} />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b border-gray-100">
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-4 py-3">Code</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Type</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Scope</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Usage</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {coupons.map((coupon) => (
              <TableRow key={coupon.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50">
                <TableCell className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="bg-gray-100 p-1.5 rounded-lg text-gray-500">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
                    </div>
                    <span className="font-black text-xs text-primary tracking-tight">{coupon.code}</span>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <Badge variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-100 border-none text-[9px] font-bold tracking-wider rounded px-1.5 py-0.5">
                    {coupon.type}
                  </Badge>
                </TableCell>
                <TableCell className="py-3">
                  <span className="text-xs font-medium text-gray-600">{coupon.scope}</span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5">
                    {coupon.usage.includes('k') || coupon.usage.includes('Used') ? (
                       <div className="w-4 h-4 rounded-full bg-green-100 flex items-center justify-center text-[7px] font-bold text-green-700">G</div>
                    ) : (
                       <div className="w-4 h-4 rounded-full bg-orange-100 flex items-center justify-center text-[7px] font-bold text-orange-700">U</div>
                    )}
                    <span className="text-[10px] font-bold text-gray-600">{coupon.usage}</span>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5">
                    <div className={cn("w-1.5 h-1.5 rounded-full", getStatusDot(coupon.status))} />
                    <span className={cn("text-[10px] font-bold", coupon.status === 'Active' ? 'text-brand-maroon-dark' : 'text-gray-500')}>{coupon.status}</span>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="p-4 border-t border-gray-100 flex items-center justify-between">
        <p className="text-[10px] text-gray-500 font-medium">Showing 4 of 24</p>
        <div className="flex items-center gap-1.5">
          <Button variant="outline" size="sm" className="h-7 px-3 rounded-lg text-[10px] font-bold">Prev</Button>
          <Button size="sm" className="h-7 px-3 rounded-lg text-[10px] font-bold bg-brand-maroon-dark text-white hover:bg-black">Next</Button>
        </div>
      </div>
    </Card>
  );
}
