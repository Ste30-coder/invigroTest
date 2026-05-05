'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { AdminSidebar } from '@/modules/admin/components/AdminSidebar'
import { AdminHeader } from '@/modules/admin/components/AdminHeader'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    // Demo Auth Check
    // In a real app, this would verify the JWT with the backend
    const hasToken = document.cookie.includes('access_token=admin_demo_session')
    
    if (!hasToken && pathname !== '/admin-login') {
      router.push('/admin-login')
    } else {
      setIsAuthorized(true)
    }
  }, [router, pathname])

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-brand-cream flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-sage-light flex">
      {/* Fixed Sidebar */}
      <AdminSidebar />
      
      {/* Main Container */}
      <div className="flex-grow flex flex-col min-h-screen overflow-hidden">
        {/* Sticky Header */}
        <AdminHeader />
        
        {/* Content Area */}
        <main className="flex-grow overflow-y-auto p-4 md:p-10">
          {children}
        </main>
      </div>
    </div>
  )
}
