import React from 'react';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { payoutHistory } from '@/modules/partner/data/partner-earnings';
import { Filter, ArrowRight, Building2, Smartphone } from 'lucide-react';

export function PayoutHistoryTable() {
  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden mb-12">
      <div className="p-8 border-b border-gray-100 flex justify-between items-center">
        <h3 className="text-xl font-black text-green-800">Payout History</h3>
        <button className="text-sm font-bold text-gray-500 hover:text-black flex items-center gap-2 transition-colors">
          <Filter size={16} /> Filter by Date
        </button>
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-[#FAFAFA] hover:bg-[#FAFAFA]">
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-400 py-4 px-8">Transaction Date</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-400 py-4">Amount</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-400 py-4">Method</TableHead>
            <TableHead className="text-[10px] font-bold uppercase tracking-widest text-gray-400 py-4 text-right px-8">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payoutHistory.map((row, i) => (
            <TableRow key={i} className="border-b border-gray-50 hover:bg-gray-50/50">
              <TableCell className="py-6 px-8">
                <div className="font-bold text-black">{row.date}</div>
                <div className="text-[10px] text-gray-400 font-medium mt-1">Ref: {row.ref}</div>
              </TableCell>
              <TableCell className="font-black text-green-700 text-lg">{row.amount}</TableCell>
              <TableCell>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-600">
                  {row.method === 'Bank Transfer' ? <Building2 size={16} className="text-gray-400" /> : <Smartphone size={16} className="text-gray-400" />}
                  {row.method}
                </div>
              </TableCell>
              <TableCell className="text-right px-8">
                <Badge 
                  variant="outline" 
                  className={
                    row.status === 'Processed' 
                      ? "bg-[#ECFDF5] text-green-700 border-none px-4 py-1.5 font-bold shadow-sm rounded-full"
                      : row.status === 'Pending'
                      ? "bg-[#FFF4E5] text-[#C28C2E] border-none px-4 py-1.5 font-bold shadow-sm rounded-full"
                      : "bg-red-50 text-red-600 border-none px-4 py-1.5 font-bold shadow-sm rounded-full"
                  }
                >
                  <span className={`w-1.5 h-1.5 rounded-full mr-2 inline-block ${
                    row.status === 'Processed' ? 'bg-green-500' : row.status === 'Pending' ? 'bg-orange-500' : 'bg-red-500'
                  }`}></span>
                  {row.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      
      <div className="p-6 bg-[#FAFAFA] flex justify-between items-center text-sm font-medium text-gray-500 border-t border-gray-100">
        <span>Showing last 4 transactions</span>
        <button className="font-bold text-green-700 hover:text-black transition-colors flex items-center gap-1">
          View Detailed Ledger <ArrowRight size={16} />
        </button>
      </div>
    </Card>
  );
}
