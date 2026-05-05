'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Image from 'next/image';
import { BrandLogo } from '@/components/ui/BrandLogo';

export function GeneralConfigurationCard() {
  return (
    <Card className="bg-white p-5 rounded-2xl border-none shadow-sm mb-6">
      <div className="flex flex-col md:flex-row justify-between items-start gap-3 mb-6">
        <div>
          <h3 className="text-lg font-black text-primary tracking-tight">General Configuration</h3>
          <p className="text-[10px] text-gray-500 font-medium mt-0.5">Global identity and core preferences.</p>
        </div>
        <Button className="bg-brand-maroon-dark hover:bg-black text-white font-bold px-4 py-2 h-auto rounded-xl shadow-xl transition-all text-xs">
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-primary">Site Name</label>
            <Input defaultValue="Invigro Pet Wellness" className="bg-gray-100 border-transparent rounded-lg h-10 focus-visible:ring-primary/20 font-medium text-xs" />
          </div>
          
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-primary">Base Currency</label>
            <Select defaultValue="inr">
              <SelectTrigger className="bg-gray-100 border-transparent rounded-lg h-10 focus:ring-primary/20 font-medium text-xs">
                <SelectValue placeholder="Select currency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="inr" className="text-xs">INR (₹) - Indian Rupee</SelectItem>
                <SelectItem value="usd" className="text-xs">USD ($) - US Dollar</SelectItem>
                <SelectItem value="eur" className="text-xs">EUR (€) - Euro</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="bg-gray-50/50 border-2 border-dashed border-gray-200 rounded-2xl p-5 flex flex-col items-center justify-center text-center cursor-pointer hover:border-green-500 hover:bg-green-50/30 transition-colors">
          <div className="flex items-center justify-center mb-3">
            <BrandLogo />
            {/* Using a placeholder for logo */}
          </div>
          <p className="text-xs font-bold text-green-700 mb-0.5">Change Brand Logo</p>
          <p className="text-[9px] text-gray-400 font-medium">Recommended: 512x512px SVG or PNG</p>
        </div>
      </div>
    </Card>
  );
}
