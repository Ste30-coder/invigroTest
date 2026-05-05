import React from 'react'
import Link from 'next/link'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 md:pt-20 pb-8 mt-auto">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8">
        
        {/* Mobile Layout (Accordion) */}
        <div className="md:hidden mb-12">
          <div className="mb-8">
            <Link href="/" className="block mb-6 hover:opacity-80 transition-opacity w-fit">
              <BrandLogo />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[280px]">
              Vrindavan Gardens, Pattom, Thiruvananthapuram, Kerala 695004
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full mb-8">
            <AccordionItem value="links">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-primary">Links</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-4 pt-2 pb-4">
                  <li><Link href="/" className="text-gray-500 hover:text-primary transition-colors block">Home</Link></li>
                  <li><Link href="/shop" className="text-gray-500 hover:text-primary transition-colors block">Shop</Link></li>
                  <li><Link href="/blog" className="text-gray-500 hover:text-primary transition-colors block">Blog</Link></li>
                  <li><Link href="/contact" className="text-gray-500 hover:text-primary transition-colors block">Contact</Link></li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="help">
              <AccordionTrigger className="font-bold text-lg hover:no-underline hover:text-primary">Help</AccordionTrigger>
              <AccordionContent>
                <ul className="space-y-4 pt-2 pb-4">
                  <li><Link href="/payment" className="text-gray-500 hover:text-primary transition-colors block">Payment Options</Link></li>
                  <li><Link href="/returns" className="text-gray-500 hover:text-primary transition-colors block">Returns</Link></li>
                  <li><Link href="/privacy" className="text-gray-500 hover:text-primary transition-colors block">Privacy Policies</Link></li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div>
            <h4 className="font-bold text-lg mb-6">Newsletter</h4>
            <form className="flex flex-col space-y-3">
              <Input 
                type="email" 
                placeholder="Enter Your Email Address" 
                className="bg-gray-50 border-gray-200 rounded-xl h-12"
              />
              <Button type="submit" className="bg-black text-white rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-primary transition-colors w-full h-12">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <Link href="/" className="block mb-6 hover:opacity-80 transition-opacity w-fit">
              <BrandLogo />
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">
              Vrindavan Gardens, Pattom, Thiruvananthapuram, Kerala 695004
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-8">Links</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="text-gray-500 hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/shop" className="text-gray-500 hover:text-primary transition-colors">Shop</Link></li>
              <li><Link href="/blog" className="text-gray-500 hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-gray-500 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="font-bold text-lg mb-8">Help</h4>
            <ul className="space-y-4">
              <li><Link href="/payment" className="text-gray-500 hover:text-primary transition-colors">Payment Options</Link></li>
              <li><Link href="/returns" className="text-gray-500 hover:text-primary transition-colors">Returns</Link></li>
              <li><Link href="/privacy" className="text-gray-500 hover:text-primary transition-colors">Privacy Policies</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-8">Newsletter</h4>
            <form className="flex flex-col space-y-3">
              <Input 
                type="email" 
                placeholder="Enter Your Email Address" 
                className="bg-gray-50 border-gray-200 rounded-xl"
              />
              <Button type="submit" className="bg-black text-white rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-primary transition-colors w-full">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-100 pt-8 text-sm text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>2023 Invigro. All rights reserved</p>
          <div className="flex space-x-4">
             <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
             <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
