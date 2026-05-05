'use client'

import type { ReactNode } from 'react'
import { QueryProvider } from '@/providers/query-provider'
import { CartProvider } from '@/providers/cart-provider'
import { Toaster } from '@/components/ui/sonner'

// Master Provider — composes all client-side providers into one wrapper.
// Used by app/layout.tsx so the layout stays thin as we add more providers.
export function Providers({ children }: { children: ReactNode }) {
  return (
    <QueryProvider>
      <CartProvider>
        {children}
        <Toaster />
      </CartProvider>
    </QueryProvider>
  )
}
