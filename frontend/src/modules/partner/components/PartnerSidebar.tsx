'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { LayoutDashboard, QrCode, Banknote, HelpCircle, LogOut, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PartnerSidebar({ isMobile }: { isMobile?: boolean }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Dashboard Home', href: '/partner/dashboard', icon: LayoutDashboard },
    { name: 'QR Codes', href: '/partner/qr-codes', icon: QrCode },
    { name: 'Earnings & Payouts', href: '/partner/earnings', icon: Banknote },
    { name: 'Support', href: '#', icon: HelpCircle },
  ];

  return (
    <aside className={cn(
      "bg-[#ECFDF5] flex flex-col transition-all duration-300",
      isMobile 
        ? "w-full min-h-full border-none" 
        : "w-64 min-h-screen fixed left-0 top-0 bottom-0 z-40 border-r border-green-100/50 hidden lg:flex"
    )}>
      <div className="p-8">
        <h2 className="text-xl font-black text-brand-maroon-dark tracking-tight">Partner Atelier</h2>
        <p className="text-[9px] font-bold text-green-600 uppercase tracking-widest mt-1">Elite Referral Program</p>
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
                  ? "bg-white text-brand-maroon-dark shadow-sm" 
                  : "text-green-800 hover:bg-white/50"
              )}
            >
              <item.icon size={18} className={isActive ? "text-brand-maroon-dark" : "text-green-700"} />
              {item.name}
              {isActive && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-brand-maroon-dark rounded-l-full" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-6 space-y-4">
        <Button className="w-full bg-brand-maroon-dark hover:bg-black text-white font-bold rounded-xl py-6 shadow-xl flex items-center justify-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
          Generate Link
        </Button>
        <div className="flex flex-col gap-1 pt-4 border-t border-green-200/50">
          <Button variant="ghost" className="justify-start text-green-800 hover:text-black hover:bg-white/50 font-bold px-4 h-10">
            <Settings size={16} className="mr-3 text-green-600" />
            Settings
          </Button>
          <Button variant="ghost" className="justify-start text-green-800 hover:text-black hover:bg-white/50 font-bold px-4 h-10">
            <LogOut size={16} className="mr-3 text-green-600" />
            Sign Out
          </Button>
        </div>
      </div>
    </aside>
  );
}
