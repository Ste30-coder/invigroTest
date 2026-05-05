'use client'

import { useEffect } from 'react'

import { Button } from '@/components/ui/button'

// Global error boundary. Renders when any uncaught error bubbles up from
// a page or nested layout. Error boundaries must be Client Components.
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Wire to Sentry before launch (Spec 8.2.4 — required for prod monitoring)
    console.error(error)
  }, [error])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>
      <p className="mt-2 text-sm opacity-70">
        An unexpected error occurred. Please try again.
      </p>
      <Button
        onClick={reset}
        variant="outline"
        className="mt-6 rounded-md border px-4 py-2 text-sm hover:opacity-80"
      >
        Try again
      </Button>
    </main>
  )
}
