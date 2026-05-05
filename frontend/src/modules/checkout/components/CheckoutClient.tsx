'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart } from '@/providers/cart-provider'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { MapPin, CheckCircle2, Smartphone, CreditCard, Building2, Banknote, ShieldCheck, Truck, Leaf, Plus } from 'lucide-react'

export function CheckoutClient() {
  const router = useRouter()
  const { cartItems, subtotal } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState<'home' | 'office'>('home')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [mounted, setMounted] = useState(false)

  const [addressForm, setAddressForm] = useState({
    home: { fullName: '', address1: '', address2: '', city: '', state: '', zip: '', phone: '' },
    office: { fullName: '', address1: '', address2: '', city: '', state: '', zip: '', phone: '' },
  })

  // Load address from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const savedAddress = localStorage.getItem('invigro_checkout_address')
    if (savedAddress) {
      try {
        setAddressForm(JSON.parse(savedAddress))
      } catch (e) {
        console.error("Failed to parse saved address", e)
      }
    }
    // Always start with empty payment method
    setPaymentMethod('')
  }, [])

  // Save address to localStorage whenever it changes, but only after mount
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('invigro_checkout_address', JSON.stringify(addressForm))
    }
  }, [addressForm, mounted])

  const currentAddress = addressForm[selectedAddress]
  
  // Basic validation: Check if required fields exist and length matches basic expectations
  const isAddressValid = Boolean(
    currentAddress.fullName.trim() && 
    currentAddress.address1.trim() && 
    currentAddress.city.trim() && 
    currentAddress.state.trim() && 
    currentAddress.zip.trim().length >= 5 && 
    currentAddress.phone.trim().length >= 10
  )

  // Clear payment if address becomes invalid
  useEffect(() => {
    if (!isAddressValid && paymentMethod !== '') {
      setPaymentMethod('')
    }
  }, [isAddressValid, paymentMethod])

  const activeStep = !isAddressValid ? 1 : (!paymentMethod ? 2 : 3)

  const gst = subtotal * 0.18
  const total = subtotal + gst

  const handlePlaceOrder = () => {
    setIsProcessing(true)
    setTimeout(() => {
      router.push('/payment-processing')
    }, 500)
  }

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddressForm({
      ...addressForm,
      [selectedAddress]: {
        ...currentAddress,
        [e.target.name]: e.target.value
      }
    })
  }

  const handlePaymentClick = (methodId: string) => {
    if (paymentMethod === methodId) {
      setPaymentMethod('') // Unselect
    } else {
      setPaymentMethod(methodId) // Select
    }
  }

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-24">
        <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Button onClick={() => router.push('/shop')} className="bg-primary text-white hover:bg-brand-maroon-dark rounded-full px-8 py-6 h-auto font-bold">
          Continue Shopping
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto w-full relative">
      {/* Sticky Stepper */}
      <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md pb-4 pt-4 -mx-4 px-4 sm:mx-0 sm:px-0 mb-8 border-b border-gray-100 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${activeStep >= 1 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>1</div>
              <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider transition-colors ${activeStep >= 1 ? 'text-primary' : 'text-gray-400'}`}>Address</span>
            </div>
            <div className={`h-[2px] w-12 mb-6 transition-colors ${activeStep >= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${activeStep >= 2 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>2</div>
              <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider transition-colors ${activeStep >= 2 ? 'text-primary' : 'text-gray-400'}`}>Payment</span>
            </div>
            <div className={`h-[2px] w-12 mb-6 transition-colors ${activeStep >= 3 ? 'bg-primary' : 'bg-gray-200'}`}></div>
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-sm transition-colors ${activeStep >= 3 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 border border-gray-200'}`}>3</div>
              <span className={`text-[10px] font-bold mt-2 uppercase tracking-wider transition-colors ${activeStep >= 3 ? 'text-primary' : 'text-gray-400'}`}>Review</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.8fr] gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          
          {/* Shipping Address Card */}
          <Card className={`bg-[#FAF8F5] border border-[#F2EFEA] rounded-3xl overflow-hidden shadow-sm transition-all duration-300 ${activeStep === 1 ? 'ring-1 ring-primary/20' : ''}`}>
            <CardContent className="p-5 md:p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg md:text-xl font-bold text-black">Shipping Address</h2>
                <Button variant="ghost" className="text-primary hover:text-brand-maroon-dark hover:bg-red-50 font-bold p-0 h-auto text-xs">
                  <Plus size={14} className="mr-1" /> Add New Address
                </Button>
              </div>

              <div className="bg-white rounded-xl p-3 flex flex-wrap gap-3 items-center justify-between mb-6 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3">
                  <MapPin className="text-gray-400 flex-shrink-0" size={18} />
                  <div>
                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">SERVICEABILITY CHECK</p>
                    <p className="font-semibold text-black text-xs sm:text-sm">Deliver to {currentAddress.zip || '...'} ({currentAddress.city || '...'})</p>
                  </div>
                </div>
                <Badge className="bg-green-50 text-green-600 hover:bg-green-50 border-none font-bold px-2 py-1 text-[10px] sm:text-xs rounded-full ml-auto">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mr-2"></span>
                  Serviceable
                </Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div 
                  className={`bg-white rounded-2xl p-4 md:p-5 border cursor-pointer transition-all ${selectedAddress === 'home' ? 'border-primary shadow-sm ring-1 ring-primary/10' : 'border-gray-100 hover:border-gray-200'}`}
                  onClick={() => setSelectedAddress('home')}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm text-black">Home</h3>
                    {selectedAddress === 'home' && <CheckCircle2 className="text-primary" size={18} />}
                  </div>
                  <div className="text-[13px] text-gray-500 leading-snug space-y-1">
                    <p className="font-bold text-black line-clamp-1">{addressForm.home.fullName || 'Name'}</p>
                    <p className="line-clamp-1">{addressForm.home.address1 || 'Address Line 1'}</p>
                    <p className="line-clamp-1">
                      {addressForm.home.address2 && `${addressForm.home.address2}, `}
                      {addressForm.home.city || 'City'}, {addressForm.home.state || 'State'} {addressForm.home.zip && `- ${addressForm.home.zip}`}
                    </p>
                    <p className="pt-1">Phone: {addressForm.home.phone || 'Phone'}</p>
                  </div>
                </div>

                <div 
                  className={`bg-white rounded-2xl p-4 md:p-5 border cursor-pointer transition-all ${selectedAddress === 'office' ? 'border-primary shadow-sm ring-1 ring-primary/10' : 'border-gray-100 hover:border-gray-200'}`}
                  onClick={() => setSelectedAddress('office')}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm text-black">Office</h3>
                    {selectedAddress === 'office' && <CheckCircle2 className="text-primary" size={18} />}
                  </div>
                  <div className="text-[13px] text-gray-500 leading-snug space-y-1">
                    <p className="font-bold text-black line-clamp-1">{addressForm.office.fullName || 'Name'}</p>
                    <p className="line-clamp-1">{addressForm.office.address1 || 'Address Line 1'}</p>
                    <p className="line-clamp-1">
                      {addressForm.office.address2 && `${addressForm.office.address2}, `}
                      {addressForm.office.city || 'City'}, {addressForm.office.state || 'State'} {addressForm.office.zip && `- ${addressForm.office.zip}`}
                    </p>
                    <p className="pt-1">Phone: {addressForm.office.phone || 'Phone'}</p>
                  </div>
                </div>
              </div>

              {/* Editable Address Form */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-black text-sm">Edit Delivery Details</h3>
                  {!isAddressValid && <span className="text-[10px] text-red-500 font-bold bg-red-50 px-2 py-1 rounded-md">Required fields missing</span>}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-gray-500">Full Name *</Label>
                    <Input name="fullName" value={currentAddress.fullName} onChange={handleAddressChange} className={`h-10 text-sm ${!currentAddress.fullName.trim() && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="Full Name" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-gray-500">Phone Number *</Label>
                    <Input name="phone" value={currentAddress.phone} onChange={handleAddressChange} className={`h-10 text-sm ${currentAddress.phone.trim().length < 10 && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="+91 98765 43210" />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-bold text-gray-500">Address Line 1 *</Label>
                    <Input name="address1" value={currentAddress.address1} onChange={handleAddressChange} className={`h-10 text-sm ${!currentAddress.address1.trim() && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="Street address, building, floor" />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-bold text-gray-500">Address Line 2</Label>
                    <Input name="address2" value={currentAddress.address2} onChange={handleAddressChange} className="h-10 text-sm" placeholder="Apartment, suite, unit, etc. (optional)" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-gray-500">City *</Label>
                    <Input name="city" value={currentAddress.city} onChange={handleAddressChange} className={`h-10 text-sm ${!currentAddress.city.trim() && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="City" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-bold text-gray-500">State *</Label>
                    <Input name="state" value={currentAddress.state} onChange={handleAddressChange} className={`h-10 text-sm ${!currentAddress.state.trim() && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="State" />
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label className="text-xs font-bold text-gray-500">Postal Code *</Label>
                    <Input name="zip" value={currentAddress.zip} onChange={handleAddressChange} className={`h-10 text-sm ${currentAddress.zip.trim().length < 5 && mounted ? 'border-red-200 bg-red-50/30' : ''}`} placeholder="Postal Code" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Method Card */}
          <Card className={`bg-[#FAF8F5] border border-[#F2EFEA] rounded-3xl overflow-hidden shadow-sm transition-all duration-300 ${activeStep < 2 ? 'opacity-50 pointer-events-none' : (activeStep === 2 ? 'ring-1 ring-primary/20' : '')}`}>
            <CardContent className="p-5 md:p-6">
              <div className="flex justify-between items-center mb-5">
                <h2 className="text-lg md:text-xl font-bold text-black">Payment Method</h2>
                {activeStep < 2 && <span className="text-[10px] text-red-600 font-bold bg-red-50 px-2 py-1 rounded-md">Complete address to continue</span>}
              </div>
              
              <div className="space-y-3">
                {[
                  { id: 'upi', label: 'UPI (Google Pay, PhonePe, Paytm)', icon: Smartphone },
                  { id: 'card', label: 'Credit / Debit Cards', icon: CreditCard },
                  { id: 'netbanking', label: 'Net Banking', icon: Building2 },
                  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
                ].map((method) => (
                  <div 
                    key={method.id}
                    onClick={() => handlePaymentClick(method.id)}
                    className={`flex items-center gap-3 bg-white rounded-2xl h-[52px] px-4 border cursor-pointer transition-all ${paymentMethod === method.id ? 'border-primary shadow-sm ring-1 ring-primary/10' : 'border-gray-100 hover:border-gray-200'}`}
                  >
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${paymentMethod === method.id ? 'border-primary' : 'border-gray-300'}`}>
                      {paymentMethod === method.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                    </div>
                    <method.icon className={paymentMethod === method.id ? "text-primary" : "text-gray-400"} size={18} />
                    <span className="font-bold text-sm text-black select-none">{method.label}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Right Column */}
        <div>
          <Card className={`bg-[#FAF8F5] border border-[#F2EFEA] rounded-3xl overflow-hidden sticky top-32 shadow-sm transition-all duration-300 ${activeStep === 3 ? 'ring-1 ring-primary/20' : ''}`}>
            <CardContent className="p-5 md:p-6">
              <h2 className="text-lg font-bold mb-5 text-black">Order Review</h2>
              
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div key={`${item.id}-${item.selectedWeight}-${item.selectedFlavour}`} className="flex gap-4 items-center">
                    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center relative flex-shrink-0 border border-gray-100">
                      <Image src={item.image} alt={item.name} fill className="object-contain p-1.5" />
                    </div>
                    <div className="flex-grow py-1">
                      <h3 className="font-bold text-xs text-black leading-tight mb-1">{item.name}</h3>
                      <p className="text-[10px] text-gray-500 mb-0.5">
                        Qty: {item.quantity} {item.selectedWeight ? `| ${item.selectedWeight}` : ''}
                      </p>
                      <div className="font-bold text-xs text-black">
                        ₹{(item.price).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm mb-5 border-y border-gray-200/60 py-5">
                <div className="flex justify-between text-black">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-black">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-bold text-green-600 text-xs mt-0.5">FREE</span>
                </div>
                <div className="flex justify-between text-black">
                  <span className="text-gray-500">GST (18%)</span>
                  <span className="font-bold">₹{gst.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-black mb-6">
                <span className="text-base font-bold">Total Amount</span>
                <span className="text-xl font-black text-primary">₹{total.toLocaleString()}</span>
              </div>

              <Button 
                onClick={handlePlaceOrder}
                disabled={isProcessing || activeStep < 3}
                className="w-full bg-primary text-white font-bold h-[52px] rounded-xl shadow-md hover:bg-brand-maroon-dark hover:shadow-lg transition-all text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShieldCheck className="mr-2" size={18} />
                {isProcessing ? 'Processing...' : (activeStep < 3 ? 'Select Payment Method' : `Pay Now ₹${total.toLocaleString()}`)}
              </Button>
              
              <p className="text-[8px] text-center text-gray-400 mt-4 uppercase tracking-widest font-bold">
                SECURELY PROCESSED VIA PAYMENT GATEWAY
              </p>
            </CardContent>
          </Card>

          {/* Trust Badges Strip */}
          <div className="mt-6 flex justify-center gap-6 text-center px-2">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center text-gray-500 shadow-sm mb-2 border border-[#F2EFEA]">
                <ShieldCheck size={16} />
              </div>
              <span className="text-[8px] uppercase tracking-wider font-bold text-gray-500">Quality Care</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center text-gray-500 shadow-sm mb-2 border border-[#F2EFEA]">
                <Truck size={16} />
              </div>
              <span className="text-[8px] uppercase tracking-wider font-bold text-gray-500">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#FAF8F5] flex items-center justify-center text-gray-500 shadow-sm mb-2 border border-[#F2EFEA]">
                <Leaf size={16} />
              </div>
              <span className="text-[8px] uppercase tracking-wider font-bold text-gray-500">Eco Friendly</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
