import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { financeSettlements } from '../../data/admin-reports';

export function FinanceSettlementTable() {
  return (
    <Card className="bg-white rounded-2xl border-none shadow-sm overflow-hidden mb-6 mt-6">
      <div className="p-4 md:p-5 flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-100 gap-3">
        <div>
          <h2 className="text-lg font-black text-primary tracking-tight">Finance & Settlement</h2>
          <p className="text-[10px] text-gray-400 font-medium mt-0.5">GST compliance and payment method split</p>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-gray-600">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Live Reconciliation
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-b border-gray-100">
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest px-4 py-3">Transaction ID</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Tax Component (CGST/SGST)</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Payment Method</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3">Status</TableHead>
              <TableHead className="text-[9px] font-bold text-gray-400 uppercase tracking-widest py-3 text-right pr-4">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {financeSettlements.map((tx, idx) => (
              <TableRow key={idx} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50">
                <TableCell className="px-4 py-3">
                  <span className="font-bold text-xs text-brand-maroon-dark">{tx.id}</span>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-2 text-[10px] font-medium text-gray-500">
                    <span>CGST: ₹{tx.cgst}</span>
                    <span>SGST: ₹{tx.sgst}</span>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-gray-700">{tx.paymentMethod}</span>
                  </div>
                </TableCell>
                <TableCell className="py-3">
                  {tx.status === 'Settled' ? (
                    <Badge className="bg-green-50 text-green-600 hover:bg-green-50 border-none text-[9px] uppercase font-bold tracking-wider px-2 py-0">SETTLED</Badge>
                  ) : (
                    <Badge className="bg-red-50 text-red-600 hover:bg-red-50 border-none text-[9px] uppercase font-bold tracking-wider px-2 py-0">REFUNDED</Badge>
                  )}
                </TableCell>
                <TableCell className="py-3 text-right pr-4">
                  <span className={`text-xs font-black ${tx.amount.startsWith('-') ? 'text-red-600' : 'text-primary'}`}>
                    {tx.amount}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="p-4 border-t border-gray-100 flex items-center justify-between">
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Showing 3 of 1,244 entries</p>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-black hover:bg-gray-50">&lt;</Button>
          <Button variant="ghost" size="sm" className="bg-white text-primary border border-gray-200 w-7 h-7 rounded-md p-0 text-xs">1</Button>
          <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-gray-50 w-7 h-7 rounded-md p-0 text-xs">2</Button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-black hover:bg-gray-50">&gt;</Button>
        </div>
      </div>
    </Card>
  );
}
