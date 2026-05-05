'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { businessTypes, paymentTerms } from '@/modules/b2b/data/b2b-registration';
import { cn } from '@/lib/utils';
import { Store, Truck, Activity, MoreHorizontal, FileText, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const icons = {
  store: Store,
  truck: Truck,
  activity: Activity,
  'more-horizontal': MoreHorizontal
};

export function B2BRegistrationForm() {
  const router = useRouter();
  const [activeType, setActiveType] = useState('pet_shop');
  const [activeTerm, setActiveTerm] = useState('net30');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/b2b/dashboard');
  };

  return (
    <div className="p-8 md:p-16 max-w-3xl mx-auto w-full">
      <div className="flex justify-between items-center mb-16">
        <div className="flex gap-8">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-bold text-brand-maroon-dark uppercase tracking-widest">STEP 01</span>
            <span className="text-sm font-bold text-brand-maroon-dark border-b-2 border-brand-maroon-dark pb-1">Identity</span>
          </div>
          <div className="flex flex-col gap-1 opacity-40">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">STEP 02</span>
            <span className="text-sm font-bold text-gray-500 pb-1">Contact</span>
          </div>
          <div className="flex flex-col gap-1 opacity-40">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">STEP 03</span>
            <span className="text-sm font-bold text-gray-500 pb-1">Finance</span>
          </div>
        </div>
        <Link href="#" className="text-sm font-bold text-brand-maroon-dark hover:underline">
          Existing Partner? Login
        </Link>
      </div>

      <form onSubmit={handleSubmit} className="space-y-16">
        {/* Section 1 */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-black text-black mb-2">Business Identity</h2>
            <p className="text-sm font-medium text-gray-600">Please provide your official registered business credentials.</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">GSTIN Number</Label>
              <div className="flex gap-4">
                <Input defaultValue="22AAAAA0000A1Z5" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium flex-1" />
                <Button type="button" className="bg-brand-maroon-dark hover:bg-black text-white h-12 px-8 rounded-xl font-bold">
                  Verify <svg className="ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </Button>
              </div>
              <p className="text-[10px] font-bold text-brand-maroon-dark flex items-center gap-1 mt-2">
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                Verified with GST Portal
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Legal Business Name</Label>
                <Input defaultValue="Invigro Pet Wellness Pvt Ltd" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Trade Name (Optional)</Label>
                <Input defaultValue="Invigro Atelier" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Nature of Business</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {businessTypes.map((type) => {
                  const Icon = icons[type.icon as keyof typeof icons] || Store;
                  const isActive = activeType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setActiveType(type.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-4 rounded-xl transition-all gap-2 h-24",
                        isActive 
                          ? "bg-brand-maroon-dark text-white shadow-md" 
                          : "bg-[#F0EEE5]/50 hover:bg-[#F0EEE5] text-black"
                      )}
                    >
                      <Icon size={20} className={isActive ? "text-white" : "text-gray-500"} />
                      <span className="text-[10px] font-bold tracking-widest uppercase">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-black text-black">Direct Contact</h2>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Contact Person Name</Label>
                <Input defaultValue="John Doe" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
              </div>
              <div className="space-y-2">
                <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Phone Number</Label>
                <div className="relative">
                  <Input defaultValue="+91 98765 43210" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium pr-24" />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-green-200 text-green-800 text-[9px] font-black uppercase tracking-widest px-2 py-1 rounded">VERIFIED</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Email Address</Label>
              <Input defaultValue="john@business.com" className="bg-[#F0EEE5]/50 border-transparent h-12 font-medium" />
            </div>

            <div className="relative h-40 bg-gray-200 rounded-2xl overflow-hidden mt-4 group cursor-pointer">
              {/* Fake Map Background */}
              <div className="absolute inset-0 bg-[#E5E0D5] opacity-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9IiNjY2MiLz48L3N2Zz4=')]"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white px-4 py-2 rounded-lg shadow-md flex items-center gap-3">
                  <MapPin size={18} className="text-brand-maroon-dark" />
                  <div>
                    <div className="text-xs font-bold text-black">Auto-detect Location</div>
                    <div className="text-[9px] text-gray-500 font-medium">Tap to pin your warehouse</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section>
          <div className="mb-8">
            <h2 className="text-3xl font-black text-black">Documents & Finance</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <Card className="border-2 border-dashed border-gray-300 bg-transparent shadow-none flex flex-col items-center justify-center py-8 rounded-2xl cursor-pointer hover:border-brand-maroon-dark hover:bg-brand-maroon-dark/5 transition-all">
              <FileText size={24} className="text-gray-400 mb-3" />
              <p className="text-sm font-bold text-black mb-1">GST Certificate</p>
              <p className="text-[10px] text-gray-500 font-medium">PDF or JPEG (Max 5MB)</p>
            </Card>
            <Card className="border-2 border-dashed border-gray-300 bg-transparent shadow-none flex flex-col items-center justify-center py-8 rounded-2xl cursor-pointer hover:border-brand-maroon-dark hover:bg-brand-maroon-dark/5 transition-all">
              <FileText size={24} className="text-gray-400 mb-3" />
              <p className="text-sm font-bold text-black mb-1">Business PAN</p>
              <p className="text-[10px] text-gray-500 font-medium">PDF or JPEG (Max 5MB)</p>
            </Card>
          </div>

          <div className="space-y-3 mb-10">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Desired Payment Terms</Label>
            <div className="flex flex-wrap gap-4">
              {paymentTerms.map((term) => {
                const isActive = activeTerm === term.id;
                return (
                  <button
                    key={term.id}
                    type="button"
                    onClick={() => !term.restricted && setActiveTerm(term.id)}
                    className={cn(
                      "px-6 py-3 rounded-full text-xs font-bold transition-all flex items-center gap-2",
                      isActive 
                        ? "bg-brand-maroon-dark text-white shadow-md" 
                        : "bg-[#F0EEE5]/50 text-black hover:bg-[#F0EEE5]",
                      term.restricted && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {term.label}
                    {isActive && term.id === 'net30' && <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-start space-x-3 bg-transparent">
            <Checkbox id="terms" defaultChecked className="mt-1 border-gray-300 data-[state=checked]:bg-brand-maroon-dark data-[state=checked]:border-brand-maroon-dark" />
            <div className="grid gap-1.5 leading-none">
              <label
                htmlFor="terms"
                className="text-xs font-medium leading-relaxed text-gray-600 cursor-pointer"
              >
                I hereby certify that the information provided is true to the best of my knowledge and I agree to Invigro's <span className="text-green-700 font-bold">Terms of Service</span> and <span className="text-green-700 font-bold">Privacy Policy</span>.
              </label>
            </div>
          </div>
        </section>

        <div className="flex items-center justify-between pt-8 border-t border-gray-200">
          <Button type="button" variant="ghost" className="text-black font-bold hover:bg-transparent hover:text-brand-maroon-dark px-0">
            <ArrowRight size={16} className="mr-2 rotate-180" />
            Save Draft
          </Button>
          <div className="relative">
            <Button type="submit" className="bg-brand-maroon-dark hover:bg-black text-white h-14 px-8 rounded-xl font-bold shadow-xl pr-16 text-sm">
              Submit Application
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <div className="absolute -right-6 -top-6 w-16 h-16 rounded-full bg-white shadow-lg flex flex-col items-center justify-center border-4 border-[#FAFAFA]">
              <span className="text-green-600 font-black text-sm leading-none">100%</span>
              <span className="text-[8px] font-bold text-black tracking-widest mt-0.5">SECURE</span>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
