import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight,
  Circle
} from 'lucide-react'
import { b2bAccounts } from '../../data/admin-customers'
import { cn } from '@/lib/utils'

export function B2BAccountsTable() {
  return (
    <div className="bg-white rounded-[2rem] shadow-sm overflow-hidden border border-gray-100/50">
      <div className="p-8 flex items-center justify-between border-b border-gray-50">
        <h3 className="text-xl font-bold text-black">All B2B Accounts</h3>
        <div className="flex gap-2">
          <Badge className="bg-green-50 text-green-600 hover:bg-green-100 border-none font-bold px-4 py-1.5 rounded-full text-xs">
            34 Active
          </Badge>
          <Badge className="bg-brand-yellow/10 text-brand-yellow-dark hover:bg-brand-yellow/20 border-none font-bold px-4 py-1.5 rounded-full text-xs">
            5 Onboarding
          </Badge>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow className="hover:bg-transparent border-none">
              <TableHead className="px-8 py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400">Business Name</TableHead>
              <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400">GSTIN</TableHead>
              <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400 text-center">Tier</TableHead>
              <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400">Credit Limit</TableHead>
              <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400">Outstanding</TableHead>
              <TableHead className="py-4 font-bold text-[10px] uppercase tracking-widest text-gray-400 text-center">Status</TableHead>
              <TableHead className="px-8 py-4 text-right"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {b2bAccounts.map((account) => (
              <TableRow key={account.id} className="hover:bg-gray-50/50 transition-colors border-b border-gray-50">
                <TableCell className="px-8 py-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-black">{account.businessName}</span>
                    <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wider mt-0.5">ID: {account.id}</span>
                  </div>
                </TableCell>
                <TableCell className="py-6">
                  <span className="font-mono text-xs text-gray-500">{account.gstin}</span>
                </TableCell>
                <TableCell className="py-6 text-center">
                  <Badge 
                    className={cn(
                      "font-black text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter",
                      account.tier === 'Platinum' && "bg-[#6f0d2f10] text-primary border-none",
                      account.tier === 'Gold' && "bg-gray-100 text-gray-600 border-none",
                      account.tier === 'Silver' && "bg-gray-100 text-gray-400 border-none"
                    )}
                  >
                    {account.tier}
                  </Badge>
                </TableCell>
                <TableCell className="py-6 font-bold text-sm text-black">{account.creditLimit}</TableCell>
                <TableCell className="py-6 font-bold text-sm text-black">
                  {account.outstanding === '₹0' ? (
                    <span className="text-gray-300">₹0</span>
                  ) : (
                    account.outstanding
                  )}
                </TableCell>
                <TableCell className="py-6 text-center">
                  <div className="flex justify-center">
                    <Circle 
                      size={10} 
                      className={cn(
                        "fill-current",
                        account.status === 'active' ? "text-green-500" : "text-red-500"
                      )} 
                    />
                  </div>
                </TableCell>
                <TableCell className="px-8 py-6 text-right">
                  <Button variant="ghost" size="icon" className="text-gray-400 hover:text-black">
                    <MoreVertical size={18} />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="p-8 flex items-center justify-between bg-gray-50/30">
        <p className="text-xs font-medium text-gray-400">
          Showing 1-10 of 39 accounts
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="w-8 h-8 rounded-lg border-gray-100">
            <ChevronLeft size={16} />
          </Button>
          {[1, 2, 3].map((page) => (
            <Button 
              key={page}
              variant={page === 1 ? "default" : "outline"}
              className={cn(
                "w-8 h-8 rounded-lg font-bold text-xs p-0",
                page === 1 ? "bg-primary text-white" : "border-gray-100 text-gray-400"
              )}
            >
              {page}
            </Button>
          ))}
          <Button variant="outline" size="icon" className="w-8 h-8 rounded-lg border-gray-100">
            <ChevronRight size={16} />
          </Button>
        </div>
      </div>
    </div>
  )
}
