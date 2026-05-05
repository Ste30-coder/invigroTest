'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Bell, HelpCircle } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { MobileNav } from '@/components/layout/MobileNav';
import { B2BSidebar } from './B2BSidebar';

export function B2BHeader() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', href: '/b2b/dashboard' },
    { name: 'Tier Benefits', href: '/b2b/tier-progress' },
    { name: 'Catalog', href: '/b2b/inventory' },
    { name: 'Quick Order', href: '/b2b/quick-order' },
    { name: 'Finances', href: '/b2b/finances' },
  ];

  return (
    <header className="h-20 bg-[#FAFAFA] flex items-center justify-between px-4 md:px-8 sticky top-0 z-30">
      <div className="flex items-center gap-2 md:gap-12">
        <MobileNav title="Wholesale Menu">
          <B2BSidebar isMobile />
        </MobileNav>
        <Link href="/" className="flex items-center gap-2">
          <BrandLogo className="h-5 md:h-6" />
          <span className="text-gray-500 text-lg md:text-xl font-black tracking-tight">B2B</span>
        </Link>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-xs font-bold transition-colors pb-1",
                  isActive 
                    ? "text-brand-maroon-dark border-b-2 border-brand-maroon-dark" 
                    : "text-gray-500 hover:text-black"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden lg:block w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={14} className="text-gray-400" />
          </div>
          <Input 
            type="text" 
            placeholder="Search catalog..." 
            className="w-full pl-9 bg-gray-100/80 border-transparent focus-visible:ring-brand-maroon-dark/20 rounded-full h-8 font-medium text-xs"
          />
        </div>

        <div className="flex items-center gap-4 text-gray-500">
          <button className="hover:text-black transition-colors relative">
            <Bell size={18} />
          </button>
          <button className="hover:text-black transition-colors">
            <HelpCircle size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-3 cursor-pointer group">
          <Avatar className="w-8 h-8">
            <AvatarImage src="/images/home/testimonial_user_courtney_1776403299233.png" alt="Avatar" className="object-cover" />
            <AvatarFallback className="bg-brand-maroon-dark text-white font-bold text-xs">SM</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
