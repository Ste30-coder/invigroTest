'use client'

import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import type { ReactNode } from 'react'
import { getQueryClient } from '@/lib/get-query-client'

// Provides the QueryClient to all Client Components via React Context.
// Must be 'use client' because QueryClientProvider uses Context.
// getQueryClient() returns the browser singleton when called in the browser.
export function QueryProvider({ children }: { children: ReactNode }) {
  const queryClient = getQueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* Dev-only floating panel to inspect queries. Tree-shaken in production. */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
