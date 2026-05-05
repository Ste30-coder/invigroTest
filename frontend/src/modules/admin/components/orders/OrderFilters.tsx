'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { statusOptions, dateRangeOptions, channelOptions, paymentMethodOptions } from '../../data/admin-orders';

export function OrderFilters() {
  const [activeChannel, setActiveChannel] = useState('B2C');

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      {/* Order Status */}
      <Card className="p-4 bg-white/40 backdrop-blur-sm border-none shadow-sm rounded-2xl space-y-3">
        <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          Order Status
        </Label>
        <Select defaultValue={statusOptions[0]}>
          <SelectTrigger className="bg-white border-none rounded-xl h-10 shadow-sm font-bold text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-none shadow-xl">
            {statusOptions.map((opt) => (
              <SelectItem key={opt} value={opt} className="font-medium text-xs">
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      {/* Date Range */}
      <Card className="p-4 bg-white/40 backdrop-blur-sm border-none shadow-sm rounded-2xl space-y-3">
        <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          Date Range
        </Label>
        <Select defaultValue={dateRangeOptions[0]}>
          <SelectTrigger className="bg-white border-none rounded-xl h-10 shadow-sm font-bold text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-none shadow-xl">
            {dateRangeOptions.map((opt) => (
              <SelectItem key={opt} value={opt} className="font-medium text-xs">
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      {/* Channel Type */}
      <Card className="p-4 bg-white/40 backdrop-blur-sm border-none shadow-sm rounded-2xl space-y-3">
        <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          Channel Type
        </Label>
        <div className="flex bg-white p-1 rounded-xl shadow-sm h-10">
          {channelOptions.map((channel) => (
            <Button
              key={channel.value}
              variant="ghost"
              onClick={() => setActiveChannel(channel.value)}
              className={cn(
                "flex-1 rounded-lg text-[10px] font-bold transition-all h-full",
                activeChannel === channel.value
                  ? "bg-primary text-white shadow-md shadow-primary/20 hover:bg-primary hover:text-white"
                  : "text-gray-400 hover:text-primary hover:bg-gray-50"
              )}
            >
              {channel.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Payment Method */}
      <Card className="p-4 bg-white/40 backdrop-blur-sm border-none shadow-sm rounded-2xl space-y-3">
        <Label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          Payment Method
        </Label>
        <Select defaultValue={paymentMethodOptions[0]}>
          <SelectTrigger className="bg-white border-none rounded-xl h-10 shadow-sm font-bold text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-xl border-none shadow-xl">
            {paymentMethodOptions.map((opt) => (
              <SelectItem key={opt} value={opt} className="font-medium text-xs">
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>
    </div>
  );
}
