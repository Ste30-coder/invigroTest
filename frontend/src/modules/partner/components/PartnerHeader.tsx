import React from 'react';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { MobileNav } from '@/components/layout/MobileNav';
import { PartnerSidebar } from './PartnerSidebar';

export function PartnerHeader() {
  return (
    <header className="h-20 bg-[#FAFAFA] border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-2 md:gap-8">
        <MobileNav title="Partner Menu">
          <PartnerSidebar isMobile />
        </MobileNav>
        <h1 className="text-lg md:text-xl font-black text-brand-maroon-dark">Partner Portal</h1>
        <div className="relative hidden md:block w-96">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={16} className="text-gray-400" />
          </div>
          <Input 
            type="text" 
            placeholder="Search analytics..." 
            className="w-full pl-11 bg-[#ECFDF5]/50 border-transparent focus-visible:ring-green-500/20 rounded-full h-10 font-medium text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-4 text-gray-500">
          <button className="hover:text-black transition-colors relative">
            <Bell size={20} />
            <div className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-[#FAFAFA]"></div>
          </button>
          <button className="hover:text-black transition-colors">
            <HelpCircle size={20} />
          </button>
        </div>
        
        <div className="w-px h-8 bg-gray-200"></div>

        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-primary group-hover:text-brand-maroon-dark transition-colors">Atelier Invigro</p>
            <p className="text-[10px] text-gray-500 font-medium">Premium Partner</p>
          </div>
          <Avatar className="w-10 h-10 border-2 border-white shadow-sm group-hover:shadow-md transition-all">
            <AvatarImage src="/images/home/testimonial_user_courtney_1776403299233.png" alt="Avatar" className="object-cover" />
            <AvatarFallback className="bg-brand-maroon-dark text-white font-bold">AI</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
