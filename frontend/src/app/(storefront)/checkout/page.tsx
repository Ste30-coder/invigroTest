import type { Metadata } from 'next'
import { CheckoutClient } from '@/modules/checkout/components/CheckoutClient'

export const metadata: Metadata = {
  title: 'Checkout',
}

export default function CheckoutPage() {
  return (
    <div className="bg-white min-h-screen py-10 md:py-16 px-4 md:px-8">
      <CheckoutClient />
    </div>
  )
}
