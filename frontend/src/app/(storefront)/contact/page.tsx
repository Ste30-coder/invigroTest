import React from 'react'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { MapPin, Mail, Phone, Package, Building2, Users } from 'lucide-react'
import { ContactForm } from '@/modules/contact/components/ContactForm'

export const metadata = {
  title: 'Contact Us | Invigro',
  description: 'Get in touch with Invigro for orders, partnerships, nutrition guidance, and support.',
}

export default function ContactPage() {
  return (
    <div className="bg-[#F8F9FA] min-h-screen pb-24">
      {/* Hero Banner */}
      <section className="bg-primary text-white pt-24 pb-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto text-center flex flex-col items-center relative z-10">
          <div className="text-sm font-bold tracking-[0.2em] uppercase mb-8 opacity-80 flex items-center">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-3 opacity-50">/</span>
            <span>Contact</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-[72px] font-black tracking-tight mb-8 leading-[1.1]">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl text-white/90 text-balance leading-relaxed">
            We’re here to help with orders, partnerships, nutrition guidance, and support.
          </p>
        </div>
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 2px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      </section>

      {/* Main Content */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <Card className="rounded-[2rem] shadow-xl shadow-black/5 border-0 hover:-translate-y-2 transition-transform duration-300 group">
            <CardContent className="p-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary flex items-center justify-center mb-8">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-[#3A3A3A] mb-4">Customer Support</h3>
              <p className="text-gray-500 font-medium mb-1 hover:text-primary transition-colors cursor-pointer">support@invigro.com</p>
              <p className="text-gray-500 font-medium hover:text-primary transition-colors cursor-pointer">+91 98765 43210</p>
            </CardContent>
          </Card>
          
          <Card className="rounded-[2rem] shadow-xl shadow-black/5 border-0 hover:-translate-y-2 transition-transform duration-300 group">
            <CardContent className="p-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary flex items-center justify-center mb-8">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-[#3A3A3A] mb-4">Wholesale / B2B</h3>
              <p className="text-primary font-bold mb-3 hover:text-primary/80 transition-colors cursor-pointer">wholesale@invigro.com</p>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">For bulk pricing, GST invoices, and partner accounts</p>
            </CardContent>
          </Card>

          <Card className="rounded-[2rem] shadow-xl shadow-black/5 border-0 hover:-translate-y-2 transition-transform duration-300 group">
            <CardContent className="p-10 text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-primary/5 group-hover:bg-primary/10 transition-colors text-primary flex items-center justify-center mb-8">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black text-[#3A3A3A] mb-4">Partner Program</h3>
              <p className="text-primary font-bold mb-3 hover:text-primary/80 transition-colors cursor-pointer">partners@invigro.com</p>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">For vets, kennels, breeders, and referral partners</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>

          {/* Right Column: Location & FAQ */}
          <div className="space-y-8 flex flex-col">
            <Card className="rounded-[2rem] shadow-xl shadow-black/5 border-0 overflow-hidden flex-1">
              {/* Map Placeholder */}
              <div className="h-56 bg-[#EBEBEB] w-full relative flex items-center justify-center">
                {/* Simulated map grid */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 relative z-10 animate-bounce cursor-pointer hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
              </div>
              <CardContent className="p-10">
                <h3 className="text-xl font-black text-[#3A3A3A] mb-6">Headquarters</h3>
                <p className="text-gray-500 font-medium leading-loose">
                  <strong className="text-[#3A3A3A]">Invigro Pets Food,</strong><br />
                  Kollam,<br />
                  Kerala 689696,<br />
                  India
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-[2rem] shadow-xl shadow-black/5 border-0">
              <CardContent className="p-10">
                <h3 className="text-xl font-black text-[#3A3A3A] mb-8">Helpful Links</h3>
                <ul className="space-y-5">
                  <li>
                    <Link href="/track" className="text-gray-500 hover:text-primary font-bold flex items-center transition-colors group">
                      <span className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-primary mr-4 transition-colors"></span>
                      Track my order
                    </Link>
                  </li>
                  <li>
                    <Link href="/returns" className="text-gray-500 hover:text-primary font-bold flex items-center transition-colors group">
                      <span className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-primary mr-4 transition-colors"></span>
                      Returns & refunds
                    </Link>
                  </li>
                  <li>
                    <Link href="/wholesale" className="text-gray-500 hover:text-primary font-bold flex items-center transition-colors group">
                      <span className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-primary mr-4 transition-colors"></span>
                      Wholesale enquiry
                    </Link>
                  </li>
                  <li>
                    <Link href="/partner" className="text-gray-500 hover:text-primary font-bold flex items-center transition-colors group">
                      <span className="w-2 h-2 rounded-full bg-gray-200 group-hover:bg-primary mr-4 transition-colors"></span>
                      Partner registration
                    </Link>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
