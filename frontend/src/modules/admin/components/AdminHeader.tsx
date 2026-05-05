'use client'

import React from 'react'
import { Search, Bell, Calendar, Download, HelpCircle, Headset } from 'lucide-react'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MobileNav } from '@/components/layout/MobileNav'
import { AdminSidebar } from './AdminSidebar'

export function AdminHeader() {
  const pathname = usePathname()

  return (
    <header className="bg-brand-sage-light px-4 md:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 border-b border-gray-100">
      <div className="flex items-center">
        <MobileNav title="Admin Menu">
          <AdminSidebar isMobile />
        </MobileNav>

        {/* Search Bar */}
        <div className="relative w-full max-w-sm xl:max-w-md hidden sm:block">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
          <Search size={16} />
        </div>
        <Input 
          type="text" 
          placeholder={
            pathname === '/admin/orders' 
              ? "Search by Order ID or Customer Name..." 
              : pathname === '/admin/products'
                ? "Search inventory..."
                : pathname === '/admin/customers'
                  ? "Search B2B accounts..."
                  : pathname === '/admin/partners'
                    ? "Search orders, SKU, or customers..."
                    : pathname === '/admin/crm'
                      ? "Search leads, sources or staff..."
                      : "Search orders, products, or customers..."
          }
          className="block w-full pl-10 pr-4 bg-white border-transparent rounded-xl text-xs focus-visible:ring-4 focus-visible:ring-primary/5 outline-none transition-all shadow-sm h-10"
        />
      </div>
    </div>

      {/* Navigation Tabs (Conditional) */}
      {pathname === '/admin/products' && (
        <div className="hidden lg:flex items-center gap-6">
          {['All Products', 'Categories', 'Stock Alerts'].map((tab, idx) => (
            <Button
              key={tab}
              variant="ghost"
              className={cn(
                "text-xs font-bold transition-all relative pb-1 h-auto p-0 hover:bg-transparent",
                idx === 0 ? "text-primary" : "text-gray-400 hover:text-black"
              )}
            >
              {tab}
              {idx === 0 && <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary rounded-full" />}
            </Button>
          ))}
        </div>
      )}

      {/* Actions & Profile */}
      <div className="flex items-center space-x-6">
        {/* Date / Report Actions */}
        <div className="hidden xl:flex items-center space-x-2">
           <Button variant="outline" className="flex items-center space-x-2 bg-white px-4 py-2 h-auto rounded-lg border-gray-100 font-bold text-[10px] text-black shadow-sm hover:bg-gray-50">
             <Calendar size={12} className="text-gray-400" />
             <span>Last 30 Days</span>
           </Button>
           <Button className="flex items-center space-x-2 bg-primary px-4 py-2 h-auto rounded-lg text-white font-bold text-[10px] shadow-lg shadow-primary/10 hover:bg-brand-maroon-dark">
             <Download size={12} />
             <span>Export Report</span>
           </Button>
        </div>

        <div className="h-8 w-[1px] bg-gray-200"></div>

        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <Button variant="ghost" size="icon" className="relative text-gray-400 hover:text-black hover:bg-transparent transition-colors w-8 h-8">
            <Bell size={18} />
            <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full border-2 border-white"></div>
          </Button>

          {/* Profile Section */}
          <div className="h-8 w-[1px] bg-gray-200 mx-1"></div>

          {pathname === '/admin/partners' ? (
            <Button variant="ghost" className="flex items-center space-x-2 px-3 py-1.5 hover:bg-white/50 rounded-lg transition-all group h-auto">
              <div className="bg-white p-1.5 rounded-md shadow-sm group-hover:scale-110 transition-transform">
                <Headset size={16} className="text-primary" />
              </div>
              <span className="font-bold text-xs text-black">Support</span>
            </Button>
          ) : (
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="font-bold text-xs text-black group-hover:text-primary transition-colors leading-none">Admin Profile</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-1">Super Admin</p>
              </div>
              <div className="relative w-8 h-8 rounded-lg overflow-hidden border-2 border-white shadow-md">
                <Image 
                  src="/images/home/testimonial_user_courtney_1776403299233.png" 
                  alt="Profile" 
                  fill 
                  className="object-cover" 
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
