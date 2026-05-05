'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  Handshake, 
  Database, 
  Megaphone, 
  FileText, 
  Settings, 
  LifeBuoy,
  LogOut,
  ChevronRight,
  Monitor
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, href: '/admin/dashboard' },
  { label: 'Products', icon: Package, href: '/admin/products' },
  { label: 'Orders', icon: ShoppingCart, href: '/admin/orders' },
  { label: 'Customers', icon: Users, href: '/admin/customers' },
  { label: 'Partners', icon: Handshake, href: '/admin/partners' },
  { label: 'CRM', icon: Database, href: '/admin/crm' },
  { label: 'Promotions', icon: Megaphone, href: '/admin/promotions' },
  { label: 'Reports', icon: FileText, href: '/admin/reports' },
  { label: 'Content', icon: Monitor, href: '/admin/content' },
  { label: 'Settings', icon: Settings, href: '/admin/settings' },
]

import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function AdminSidebar({ isMobile }: { isMobile?: boolean }) {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    document.cookie = "access_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
    router.push('/admin-login')
  }

  return (
    <aside className={cn(
      "flex flex-col h-full bg-white transition-all duration-300",
      isMobile ? "w-full border-none" : "w-[260px] border-r border-gray-100 sticky top-0 hidden lg:flex h-screen"
    )}>
      <div className="p-6 pb-8 flex items-center space-x-3">
        <div>
          <BrandLogo />
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-1">Pet Food Atelier</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow px-3 space-y-0.5">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center justify-between px-4 py-2.5 rounded-xl transition-all group",
                isActive 
                  ? "bg-primary/5 text-primary" 
                  : "text-gray-400 hover:text-black hover:bg-gray-50"
              )}
            >
              <div className="flex items-center space-x-3">
                <item.icon size={18} className={cn("transition-colors", isActive ? "text-primary" : "group-hover:text-black")} />
                <span className="font-bold text-xs">{item.label}</span>
              </div>
              {isActive && <div className="w-1 h-1 rounded-full bg-primary"></div>}
            </Link>
          )
        })}
      </nav>

      {/* Logout & Support */}
      <div className="p-6 space-y-3">
        <Button 
          variant="ghost"
          onClick={handleLogout}
          className="flex items-center justify-start space-x-3 px-4 py-4 w-full text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all font-bold text-xs h-auto"
        >
          <LogOut size={18} />
          <span>Logout System</span>
        </Button>
        
        <Button className="bg-brand-maroon-dark text-white w-full py-5 rounded-xl font-bold text-xs shadow-xl flex items-center justify-center space-x-2 hover:bg-black transition-all h-auto">
          <LifeBuoy size={16} />
          <span>Support Portal</span>
        </Button>
      </div>
    </aside>
  )
}
