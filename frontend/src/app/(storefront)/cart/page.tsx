import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Cart',
}

// Placeholder — Phase 2 Module 3 (Cart + Coupon).
// Primary UX is a side-drawer triggered from the header. This full-page route is
// the fallback for direct links and deep-linking (e.g. shared cart URLs, SEO).
export default function CartPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Cart</h1>
    </div>
  )
}
