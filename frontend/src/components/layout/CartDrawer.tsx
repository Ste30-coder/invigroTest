'use client'

import React, { useEffect } from 'react'
import { X, Minus, Plus, Trash2, ShoppingBag, ShieldCheck } from 'lucide-react'
import { useCart } from '@/providers/cart-provider'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'

export function CartDrawer() {
  const { isCartOpen, closeCart, cartItems, updateQuantity, removeFromCart, subtotal } = useCart()
  const router = useRouter()

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isCartOpen])

  const gst = subtotal * 0.18
  const total = subtotal + gst

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/40 z-[100] backdrop-blur-sm transition-opacity duration-300 ${isCartOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 right-0 h-[100dvh] w-full md:w-[480px] bg-white z-[101] shadow-2xl transition-transform duration-500 ease-in-out transform flex flex-col ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 bg-white flex-shrink-0">
          <h2 className="text-xl font-bold flex items-center gap-2 text-black">
            <ShoppingBag size={20} className="text-primary" />
            Shopping Cart
            <span className="text-sm font-normal text-gray-500 ml-1">
              ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
            </span>
          </h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={closeCart}
            className="rounded-full transition-colors text-gray-500 hover:text-black hover:bg-gray-100 h-8 w-8"
          >
            <X size={20} />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-5 bg-gray-50/50">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
              <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center text-primary mb-2">
                <ShoppingBag size={32} className="opacity-60" />
              </div>
              <h3 className="text-xl font-bold text-black">Your cart is empty</h3>
              <p className="text-sm text-gray-500 max-w-[220px]">Add your favorite pet meals to continue.</p>
              <Button 
                onClick={closeCart} 
                className="mt-4 bg-primary hover:bg-brand-maroon-dark text-white rounded-full px-8 py-5 font-bold shadow-md transition-all"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div key={`${item.id}-${item.selectedWeight}-${item.selectedFlavour}`} className="flex gap-4 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 bg-brand-cream/50 rounded-xl flex items-center justify-center p-2 flex-shrink-0 relative border border-brand-cream">
                    <Image src={item.image} alt={item.name} fill className="object-contain p-2 hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-bold text-sm text-black leading-tight">{item.name}</h3>
                        <Button 
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFromCart(item.id, item.selectedWeight, item.selectedFlavour)}
                          className="text-gray-300 hover:text-red-500 hover:bg-red-50 h-6 w-6 -mt-1 -mr-1 rounded-full flex-shrink-0"
                        >
                          <Trash2 size={14} />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 mt-1.5 mb-3">
                        {item.selectedWeight && <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">{item.selectedWeight}</span>}
                        {item.selectedFlavour && <span className="inline-flex items-center rounded-md bg-gray-50 px-2 py-0.5 text-[10px] font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10">{item.selectedFlavour}</span>}
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-end mt-auto">
                      <p className="font-bold text-primary text-sm sm:text-base">Rs. {(item.price * item.quantity).toLocaleString()}</p>
                      
                      <div className="flex items-center border border-gray-200 rounded-lg h-8 bg-white shadow-sm">
                        <Button 
                          variant="ghost"
                          onClick={() => updateQuantity(item.id, item.selectedWeight, item.selectedFlavour, -1)}
                          className="h-full w-8 p-0 text-gray-500 hover:text-primary rounded-l-lg hover:bg-brand-cream/30"
                          disabled={item.quantity <= 1}
                        >
                          <Minus size={14} />
                        </Button>
                        <span className="w-6 text-center text-xs font-bold text-black">{item.quantity}</span>
                        <Button 
                          variant="ghost"
                          onClick={() => updateQuantity(item.id, item.selectedWeight, item.selectedFlavour, 1)}
                          className="h-full w-8 p-0 text-gray-500 hover:text-primary rounded-r-lg hover:bg-brand-cream/30"
                        >
                          <Plus size={14} />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Order Summary */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 bg-white border-t border-gray-100 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)] z-10 flex-shrink-0">
            <Card className="bg-brand-cream/30 border-brand-cream/50 rounded-xl mb-4 overflow-hidden shadow-sm">
              <CardContent className="p-4">
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-black">
                    <span className="text-gray-500">Subtotal</span>
                    <span className="font-semibold">Rs. {subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-black">
                    <span className="text-gray-500">GST (18%)</span>
                    <span className="font-semibold">Rs. {gst.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Shipping</span>
                    <span className="text-primary font-semibold text-xs mt-0.5">Calculated at checkout</span>
                  </div>
                  
                  <div className="flex gap-2 pt-3 pb-1 mt-1 border-t border-gray-200/60">
                    <Input 
                      type="text" 
                      placeholder="Promo code" 
                      className="flex-grow bg-white border-gray-200 rounded-lg px-3 h-10 text-sm focus:ring-1 focus:ring-primary outline-none text-black shadow-sm"
                    />
                    <Button variant="outline" className="h-10 px-4 rounded-lg font-bold text-xs text-black border-gray-200 hover:bg-gray-50 shadow-sm">
                      Apply
                    </Button>
                  </div>

                  <div className="pt-3 mt-1 border-t border-gray-200 flex justify-between items-center text-black">
                     <span className="text-base font-bold">Total</span>
                     <div className="text-right flex items-baseline gap-1">
                        <span className="text-xs text-gray-500 font-normal mr-1">INR</span>
                        <span className="text-xl font-black text-primary">Rs. {total.toLocaleString()}</span>
                     </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              onClick={() => {
                closeCart()
                router.push('/checkout')
              }}
              className="w-full bg-primary text-white font-bold rounded-xl shadow-md hover:bg-brand-maroon-dark hover:shadow-lg transition-all h-[52px] text-base"
            >
              Proceed to Checkout
            </Button>
            
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-bold text-gray-400 tracking-wider uppercase">
               <ShieldCheck size={14} className="text-green-600 opacity-80" />
               Secure Checkout Guaranteed
            </div>
          </div>
        )}
      </div>
    </>
  )
}
