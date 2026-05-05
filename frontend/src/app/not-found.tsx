import Link from 'next/link'

// 404 page — renders when a route doesn't exist or notFound() is called.
// Root-level: also catches unmatched URLs across the whole app.
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8 text-center">
      <h2 className="text-2xl font-semibold">Page not found</h2>
      <p className="mt-2 text-sm opacity-70">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-md border px-4 py-2 text-sm hover:opacity-80"
      >
        Back to home
      </Link>
    </main>
  )
}
