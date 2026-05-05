import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin',
}

// Placeholder — real admin dashboard (sales metrics, pending orders, etc.)
// is built in Phase 3 per ROADMAP.md.
export default function AdminPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Admin</h1>
    </div>
  )
}
