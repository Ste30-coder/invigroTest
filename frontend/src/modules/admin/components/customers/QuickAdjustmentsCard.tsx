'use client'

import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Edit3 } from 'lucide-react'
import { quickAdjustmentOptions } from '../../data/admin-customers'

export function QuickAdjustmentsCard() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden flex flex-col h-full">
      <CardHeader className="p-10 pb-6">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-red-50 text-primary rounded-2xl shadow-sm">
            <Edit3 size={24} />
          </div>
          <div>
            <CardTitle className="text-2xl font-black text-black">Quick Adjustments</CardTitle>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">
              Edit active account parameters
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="px-10 pb-10 space-y-8 flex-grow">
        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Select Account</label>
          <Select defaultValue={quickAdjustmentOptions.accounts[0]}>
            <SelectTrigger className="w-full bg-gray-50 border-transparent py-7 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 transition-all">
              <SelectValue placeholder="Select account" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-gray-100 shadow-xl">
              {quickAdjustmentOptions.accounts.map(acc => (
                <SelectItem key={acc} value={acc} className="font-bold py-3">{acc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Edit Tier</label>
            <Select defaultValue={quickAdjustmentOptions.tiers[0]}>
              <SelectTrigger className="w-full bg-gray-50 border-transparent py-7 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 transition-all">
                <SelectValue placeholder="Select tier" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-100 shadow-xl">
                {quickAdjustmentOptions.tiers.map(tier => (
                  <SelectItem key={tier} value={tier} className="font-bold py-3">{tier}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Assign Manager</label>
            <Select defaultValue={quickAdjustmentOptions.managers[0]}>
              <SelectTrigger className="w-full bg-gray-50 border-transparent py-7 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 transition-all">
                <SelectValue placeholder="Select manager" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-gray-100 shadow-xl">
                {quickAdjustmentOptions.managers.map(manager => (
                  <SelectItem key={manager} value={manager} className="font-bold py-3">{manager}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Set Credit Limit (INR)</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">₹</span>
            <Input 
              type="number" 
              defaultValue="1500000"
              className="w-full pl-10 pr-6 py-7 bg-gray-50 border-transparent rounded-2xl text-sm font-bold focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none"
            />
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-brand-maroon-dark text-white rounded-2xl py-8 h-auto font-black text-sm shadow-xl shadow-primary/20 transition-all transform hover:-translate-y-1">
          Save Account Details
        </Button>
      </CardContent>
    </Card>
  )
}
