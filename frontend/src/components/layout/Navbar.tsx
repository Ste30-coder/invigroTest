'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingCart, Heart, Search, User, Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useCart } from '@/providers/cart-provider'
import { Button } from '@/components/ui/button'
import { BrandLogo } from '@/components/ui/BrandLogo'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"

export function Navbar() {
  const pathname = usePathname()
  const { cartCount, openCart } = useCart()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ]

  const mobileNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm relative">
      {/* Desktop Layout */}
      <div className="hidden md:flex max-w-[1280px] mx-auto px-4 md:px-8 justify-between items-center py-4">
        {/* Logo */}
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <BrandLogo />
        </Link>

        {/* Navigation */}
        <nav className="flex items-center space-x-12">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={cn(
                "font-medium transition-colors hover:text-primary",
                (pathname === link.path || (link.name === 'Shop' && pathname.startsWith('/product')) || (link.name === 'Blog' && pathname.startsWith('/blog')))
                  ? "text-primary border-b-2 border-primary"
                  : "text-gray-500"
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Icons */}
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" className="hover:text-primary transition-colors">
            <User size={22} />
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-primary transition-colors">
            <Search size={22} />
          </Button>
          <Button variant="ghost" size="icon" className="hover:text-primary transition-colors">
            <Heart size={22} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className="relative hover:text-primary transition-colors"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="flex md:hidden justify-between items-center px-4 py-3">
        <div className="flex items-center gap-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-primary hover:bg-gray-50">
                <Menu size={24} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[350px] p-0 bg-white border-r-0 rounded-r-2xl overflow-hidden flex flex-col">
              <SheetHeader className="p-6 text-left border-b border-gray-100 mt-4">
                <SheetTitle>
                  <BrandLogo className="h-8" />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col flex-grow px-6 py-4 overflow-y-auto">
                {mobileNavLinks.map((link) => (
                  <SheetClose asChild key={link.name}>
                    <Link
                      href={link.path}
                      className="text-primary font-bold text-xl py-5 border-b border-gray-50 last:border-none hover:opacity-80 transition-opacity"
                    >
                      {link.name}
                    </Link>
                  </SheetClose>
                ))}
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="hover:opacity-80 transition-opacity ml-2">
            <BrandLogo className="h-8" />
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-primary hover:bg-gray-50">
            <Search size={22} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={openCart}
            className="relative text-primary hover:bg-gray-50"
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  )
}
