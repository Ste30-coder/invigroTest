'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, Award, Package, PlusSquare, FileText, CreditCard, Settings, HelpCircle, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function B2BSidebar({ isMobile }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard', href: '/b2b/dashboard', icon: LayoutDashboard },
    { name: 'Tier Progress', href: '/b2b/tier-progress', icon: Award },
    { name: 'Inventory', href: '/b2b/inventory', icon: Package },
    { name: 'Bulk Orders', href: '/b2b/quick-order', icon: PlusSquare },
    { name: 'Invoices', href: '#', icon: FileText },
    { name: 'Credit Line', href: '/b2b/finances', icon: CreditCard },
  ];

  return (
    <aside className={cn(
      "bg-[#FAFAFA] flex flex-col transition-all duration-300",
      isMobile 
        ? "w-full min-h-full border-none" 
        : "w-64 min-h-screen fixed left-0 top-0 bottom-0 z-40 border-r border-gray-100 hidden lg:flex"
    )}>
      <div className="p-8">
        <div className="w-8 h-8 rounded-lg bg-brand-maroon-dark text-white font-bold flex items-center justify-center mb-4">I</div>
        <h2 className="text-lg font-black text-brand-maroon-dark tracking-tight leading-tight">Wholesale Portal</h2>
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-1">Verified Buyer</p>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all relative",
                isActive 
                  ? "bg-[#ECFDF5] text-brand-maroon-dark shadow-sm" 
                  : "text-gray-500 hover:bg-white hover:text-black"
              )}
            >
              <item.icon size={18} className={isActive ? "text-brand-maroon-dark" : "text-gray-400"} />
              {item.name}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-brand-maroon-dark rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 space-y-4">
        <Button asChild className="w-full bg-brand-maroon-dark hover:bg-black text-white font-bold rounded-xl py-6 shadow-xl flex items-center justify-center gap-2">
          <Link href="/b2b/quick-order">
            <PlusSquare size={16} />
            New Quick Order
          </Link>
        </Button>
        <div className="flex flex-col gap-1 pt-4 border-t border-gray-100">
          <Button variant="ghost" className="justify-start text-gray-500 hover:text-black hover:bg-white font-bold px-4 h-10">
            <Settings size={16} className="mr-3" />
            Settings
          </Button>
          <Button variant="ghost" className="justify-start text-gray-500 hover:text-black hover:bg-white font-bold px-4 h-10">
            <HelpCircle size={16} className="mr-3" />
            Support
          </Button>
          <Button variant="ghost" className="justify-start text-gray-500 hover:text-black hover:bg-white font-bold px-4 h-10 mt-6">
            <LogOut size={16} className="mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </aside>
  );
}
