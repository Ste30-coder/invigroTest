'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Filter } from 'lucide-react';

export function CatalogFilters() {
  return (
    <Card className="p-6 md:p-8 border-none shadow-sm rounded-2xl bg-[#E5E0D5]/30 mb-8 flex flex-col md:flex-row items-end gap-6">
      <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Life Stage</Label>
          <Select defaultValue="all">
            <SelectTrigger className="w-full bg-white border-transparent h-12 font-bold shadow-sm rounded-xl">
              <SelectValue placeholder="Select Stage" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Life Stages</SelectItem>
              <SelectItem value="puppy">Puppy / Kitten</SelectItem>
              <SelectItem value="adult">Adult</SelectItem>
              <SelectItem value="senior">Senior</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label className="text-[9px] font-bold uppercase tracking-widest text-gray-500">Diet Type</Label>
          <Select defaultValue="all">
            <SelectTrigger className="w-full bg-white border-transparent h-12 font-bold shadow-sm rounded-xl">
              <SelectValue placeholder="Select Diet" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Formulations</SelectItem>
              <SelectItem value="grain-free">Grain-Free</SelectItem>
              <SelectItem value="weight-management">Weight Management</SelectItem>
              <SelectItem value="sensitive">Sensitive Stomach</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <div className="flex items-center gap-4 w-full md:w-auto">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-gray-500">Sort by:</span>
          <Select defaultValue="popularity">
            <SelectTrigger className="w-32 bg-transparent border-transparent h-12 font-bold shadow-none hover:bg-white/50 rounded-xl px-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popularity">Popularity</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <button className="w-12 h-12 rounded-xl bg-brand-maroon-dark text-white flex items-center justify-center hover:bg-black transition-colors shadow-md shrink-0">
          <Filter size={18} />
        </button>
      </div>
    </Card>
  );
}
