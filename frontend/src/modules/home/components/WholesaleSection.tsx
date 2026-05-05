import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const WHOLESALE_IMG = '/images/home/wholesale_pets_1776403117157.png'

export function WholesaleSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        <div className="bg-brand-beige rounded-[48px] overflow-hidden flex flex-col lg:flex-row items-center border border-gray-100">
          <div className="w-full lg:w-1/2 h-[450px] relative">
             <Image src={WHOLESALE_IMG} alt="Wholesale Pets" fill className="object-cover" />
          </div>
          <div className="w-full lg:w-1/2 p-16 lg:p-24">
             <h2 className="text-4xl lg:text-5xl font-bold mb-8 text-black">Wholesale Buyers</h2>
             <p className="text-gray-600 text-lg leading-relaxed mb-12">
               Join our B2B network specialized pricing, GST invoices, prioritized shipping, and dedicated account management.
             </p>
             <Button asChild className="bg-primary text-white px-12 py-7 h-auto rounded font-bold text-sm uppercase tracking-widest hover:bg-brand-maroon-dark hover:shadow-xl transition-all">
               <Link href="/B2Bpartner">
                 Register
               </Link>
             </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
