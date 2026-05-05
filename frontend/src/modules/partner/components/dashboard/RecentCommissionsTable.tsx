import React from 'react';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { recentCommissions } from '@/modules/partner/data/partner-dashboard';
import { ArrowRight } from 'lucide-react';

export function RecentCommissionsTable() {
  return (
    <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden">
      <div className="p-8 border-b border-gray-100 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-black text-brand-maroon-dark">Recent Commissions</h3>
          <p className="text-sm font-medium text-gray-500 mt-1">Detailed breakdown of your generated revenue</p>
        </div>
        <button className="text-sm font-bold text-brand-maroon-dark hover:text-black flex items-center gap-1 transition-colors">
          View All <ArrowRight size={16} />
        </button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-[#FAFAFA] hover:bg-[#FAFAFA]">
            <TableHead className="text-xs font-bold uppercase tracking-widest text-gray-400 py-4 px-8">Order ID</TableHead>
            <TableHead className="text-xs font-bold uppercase tracking-widest text-gray-400 py-4">Date</TableHead>
            <TableHead className="text-xs font-bold uppercase tracking-widest text-gray-400 py-4">Order Amount</TableHead>
            <TableHead className="text-xs font-bold uppercase tracking-widest text-gray-400 py-4">Commission</TableHead>
            <TableHead className="text-xs font-bold uppercase tracking-widest text-gray-400 py-4 text-right px-8">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {recentCommissions.map((row) => (
            <TableRow key={row.id} className="border-b border-gray-50 hover:bg-gray-50/50">
              <TableCell className="font-bold text-green-700 py-5 px-8">{row.id}</TableCell>
              <TableCell className="text-sm font-medium text-gray-600">{row.date}</TableCell>
              <TableCell className="font-bold text-black">{row.orderAmount}</TableCell>
              <TableCell className="font-bold text-[#C28C2E]">{row.commission}</TableCell>
              <TableCell className="text-right px-8">
                <Badge 
                  variant="outline" 
                  className={
                    row.status === 'Confirmed' 
                      ? "bg-[#ECFDF5] text-green-700 border-none px-3 py-1 font-bold shadow-sm"
                      : "bg-[#FFF4E5] text-[#C28C2E] border-none px-3 py-1 font-bold shadow-sm"
                  }
                >
                  <span className={`w-1.5 h-1.5 rounded-full mr-2 inline-block ${row.status === 'Confirmed' ? 'bg-green-500' : 'bg-orange-500'}`}></span>
                  {row.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
