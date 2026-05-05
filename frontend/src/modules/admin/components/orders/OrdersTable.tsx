'use client';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { ordersList } from '../../data/admin-orders';
import { cn } from '@/lib/utils';

export function OrdersTable() {
  return (
    <div className="space-y-4 mb-6">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-gray-100">
              <TableHead className="py-3 pl-4 font-black text-[9px] uppercase tracking-widest text-gray-400">Order #</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Customer</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Channel</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Total</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Payment</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Status</TableHead>
              <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Date</TableHead>
              <TableHead className="py-3 text-right pr-4 font-black text-[9px] uppercase tracking-widest text-gray-400">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ordersList.map((order) => (
              <TableRow key={order.id} className="hover:bg-gray-50/50 border-gray-100 group">
                <TableCell className="py-3 pl-4 font-black text-xs text-primary">
                  {order.orderNumber}
                </TableCell>
                
                <TableCell className="py-3">
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-xs text-black leading-none">{order.customer.name}</h4>
                    <p className="text-[10px] text-gray-400">{order.customer.email}</p>
                  </div>
                </TableCell>
                
                <TableCell className="py-3">
                  <Badge variant="outline" className="rounded-full px-2 py-0.5 font-bold text-[9px] uppercase tracking-widest border-gray-100 bg-gray-50 text-gray-500">
                    {order.channel}
                  </Badge>
                </TableCell>
                
                <TableCell className="py-3 font-black text-xs text-black">
                  ${order.total.toFixed(2)}
                </TableCell>
                
                <TableCell className="py-3">
                  <Badge 
                    className={cn(
                      "rounded-full px-2.5 py-0.5 font-bold text-[9px] uppercase tracking-wider border-none shadow-none",
                      order.paymentStatus === 'Paid' ? "bg-green-100 text-green-600" :
                      order.paymentStatus === 'Pending' ? "bg-orange-100 text-orange-600" :
                      "bg-red-100 text-red-600"
                    )}
                  >
                    {order.paymentStatus}
                  </Badge>
                </TableCell>
                
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5">
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      order.status === 'Shipped' ? "bg-green-500" :
                      order.status === 'Processing' ? "bg-blue-500" :
                      order.status === 'Cancelled' ? "bg-red-500" : "bg-orange-400"
                    )} />
                    <span className="text-[10px] font-bold text-gray-600">{order.status}</span>
                  </div>
                </TableCell>
                
                <TableCell className="py-3 font-bold text-[10px] text-gray-400">
                  {order.date}
                </TableCell>
                
                <TableCell className="py-3 text-right pr-4">
                  <Button variant="ghost" className="h-7 px-3 rounded-lg text-[9px] font-black uppercase tracking-widest text-primary hover:text-white hover:bg-primary transition-all">
                    View
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-2">
        <p className="text-[10px] font-bold text-gray-400">
          Showing <span className="text-primary">1-10</span> of <span className="text-primary">482</span>
        </p>
        
        <div className="flex items-center gap-1.5">
          <Button variant="ghost" className="text-gray-400 hover:text-primary p-1 h-auto rounded-lg">
            <ChevronLeft size={16} />
          </Button>
          <div className="flex items-center gap-1">
             {[1, 2, 3].map((page) => (
               <Button
                 key={page}
                 className={cn(
                   "w-8 h-8 rounded-lg font-black text-xs",
                   page === 1 ? "bg-primary text-white shadow-md shadow-primary/20" : "bg-white text-gray-400 hover:text-primary shadow-sm"
                 )}
               >
                 {page}
               </Button>
             ))}
          </div>
          <Button variant="ghost" className="text-gray-400 hover:text-primary p-1 h-auto rounded-lg">
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
}
