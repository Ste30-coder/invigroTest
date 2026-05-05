import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Order placed',
}

// Placeholder — Phase 2 Module 4 (Checkout + Razorpay).
// Rendered after Razorpay confirms payment. Reads orderId from search params.
export default function CheckoutSuccessPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Order placed</h1>
    </div>
  )
}
