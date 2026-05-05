'use client';

import React from 'react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, CheckCircle2, Download, Trash2 } from 'lucide-react';
import { categoryOptions, statusOptions, stockLevelOptions } from '../../data/admin-products';

import { Button } from '@/components/ui/button';

export function InventoryFilters() {
  return (
    <div className="bg-white/40 backdrop-blur-sm p-4 rounded-2xl space-y-4 mb-6">
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <Input
            placeholder="Search by SKU, Name or Category..."
            className="pl-10 h-10 bg-white border-none rounded-xl shadow-sm focus-visible:ring-primary font-medium text-sm"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <Select defaultValue={categoryOptions[0]}>
            <SelectTrigger className="w-[160px] h-10 bg-white border-none rounded-xl shadow-sm font-bold text-xs">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-xl">
              {categoryOptions.map((opt) => (
                <SelectItem key={opt} value={opt} className="font-medium rounded-lg text-xs">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select defaultValue={statusOptions[0]}>
            <SelectTrigger className="w-[130px] h-10 bg-white border-none rounded-xl shadow-sm font-bold text-xs">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-xl">
              {statusOptions.map((opt) => (
                <SelectItem key={opt} value={opt} className="font-medium rounded-lg text-xs">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select defaultValue={stockLevelOptions[0]}>
            <SelectTrigger className="w-[130px] h-10 bg-white border-none rounded-xl shadow-sm font-bold text-xs">
              <SelectValue placeholder="Stock Level" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-none shadow-xl">
              {stockLevelOptions.map((opt) => (
                <SelectItem key={opt} value={opt} className="font-medium rounded-lg text-xs">
                  {opt}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Bulk Actions */}
      <div className="flex items-center gap-6 pt-2">
        <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
          Bulk Actions
        </span>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors h-auto w-auto" title="Approve">
            <CheckCircle2 size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="p-2 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors h-auto w-auto" title="Export">
            <Download size={20} />
          </Button>
          <Button variant="ghost" size="icon" className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors h-auto w-auto" title="Delete">
            <Trash2 size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
}
