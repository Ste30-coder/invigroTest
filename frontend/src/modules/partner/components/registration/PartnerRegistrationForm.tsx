'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { businessTypes } from '@/modules/partner/data/partner-registration';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';
import { Building2, Stethoscope, Home, PawPrint, ShoppingBag, MoreHorizontal, User } from 'lucide-react';

const icons = {
  stethoscope: Stethoscope,
  home: Home,
  paw: PawPrint,
  building: Building2,
  'shopping-bag': ShoppingBag,
  'more-horizontal': MoreHorizontal
};

export function PartnerRegistrationForm() {
  const router = useRouter();
  const [activeType, setActiveType] = useState('veterinary');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/partner/dashboard');
  };

  return (
    <Card className="border-none shadow-xl rounded-[2rem] bg-white p-8 md:p-12 h-full">
      <div className="mb-10">
        <h2 className="text-2xl md:text-3xl font-black text-black mb-2">Partner Registration</h2>
        <p className="text-gray-500 font-medium text-sm">Complete your profile to join the Organic Atelier network.</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-between mb-12 relative">
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-0.5 bg-gray-100 z-0"></div>
        <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-2">
          <div className="w-8 h-8 rounded-full bg-brand-maroon-dark text-white font-bold flex items-center justify-center text-xs shadow-md">1</div>
          <span className="text-[10px] font-bold text-brand-maroon-dark uppercase tracking-widest hidden sm:block">Business Details</span>
        </div>
        <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-2">
          <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 font-bold flex items-center justify-center text-xs">2</div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden sm:block">Banking & Verification</span>
        </div>
        <div className="relative z-10 flex flex-col items-center gap-2 bg-white px-2">
          <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 font-bold flex items-center justify-center text-xs">3</div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest hidden sm:block">Agreement</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Full Name</Label>
            <Input defaultValue="John Doe" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Business Name</Label>
            <Input defaultValue="The Vet Clinic" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Business Type</Label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {businessTypes.map((type) => {
              const Icon = icons[type.icon as keyof typeof icons] || User;
              const isActive = activeType === type.id;
              return (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setActiveType(type.id)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all gap-2",
                    isActive 
                      ? "border-brand-maroon bg-brand-maroon text-white shadow-md" 
                      : "border-transparent bg-[#F0EEE5]/30 hover:bg-[#F0EEE5]/80 text-gray-600"
                  )}
                >
                  <Icon size={20} className={isActive ? "text-white" : "text-brand-maroon"} />
                  <span className="text-xs font-bold tracking-wide uppercase">{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">City</Label>
            <Input defaultValue="San Francisco" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Phone</Label>
            <Input defaultValue="+1 234 567 890" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Email</Label>
          <Input defaultValue="contact@business.com" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
        </div>

        <div className="pt-6 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-brand-maroon-dark text-white flex items-center justify-center">
              <Building2 size={16} />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-widest">Banking Details</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Bank Name</Label>
              <Input defaultValue="Global Trust Bank" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">Account Number</Label>
              <Input defaultValue="0000 1111 2222 3333" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs font-bold uppercase tracking-widest text-gray-600">IFSC / UPI ID</Label>
            <Input defaultValue="GTB0001234 or user@bank" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
          </div>
        </div>

        <div className="pt-6 border-t border-gray-100">
          <div className="flex items-start space-x-3 bg-gray-50 p-4 rounded-xl">
            <Checkbox id="terms" defaultChecked className="mt-1" />
            <div className="grid gap-1.5 leading-none">
              <label
                htmlFor="terms"
                className="text-xs font-medium leading-relaxed text-gray-600 cursor-pointer"
              >
                I agree to the <span className="text-brand-maroon font-bold">Partnership Agreement</span> and <span className="text-brand-maroon font-bold">Terms & Conditions</span>. I confirm that the details provided are accurate.
              </label>
            </div>
          </div>
        </div>

        <Button type="submit" className="w-full bg-brand-maroon-dark hover:bg-black text-white py-6 rounded-xl font-bold shadow-xl shadow-brand-maroon-dark/20 transition-all text-sm uppercase tracking-widest">
          Register as Partner
          <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </Button>
        <p className="text-center text-[10px] font-bold uppercase tracking-widest text-gray-400 mt-4">Secure 256-bit SSL encrypted registration process.</p>
      </form>
    </Card>
  );
}
