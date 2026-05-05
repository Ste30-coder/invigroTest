'use client'

import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2 } from 'lucide-react'

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <Card className="rounded-[2rem] shadow-xl border-0 bg-white text-center py-32 flex flex-col items-center justify-center h-full">
        <CardContent className="flex flex-col items-center">
          <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-8 animate-in zoom-in duration-500">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-3xl font-black text-[#3A3A3A] mb-4">Thank you!</h3>
          <p className="text-gray-500 text-lg font-medium max-w-sm">
            Your message has been received. Our team will contact you shortly.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-[2rem] shadow-2xl shadow-black/5 border-0 bg-white overflow-hidden h-full">
      <CardContent className="p-8 md:p-12">
        <h2 className="text-3xl font-black text-[#3A3A3A] mb-8">Send us a message</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="name" className="text-[#3A3A3A] font-bold">Full Name</Label>
              <Input id="name" required placeholder="John Doe" className="rounded-xl bg-gray-50 border-gray-100 h-14 px-5 shadow-inner" />
            </div>
            <div className="space-y-3">
              <Label htmlFor="email" className="text-[#3A3A3A] font-bold">Email Address</Label>
              <Input id="email" type="email" required placeholder="john@example.com" className="rounded-xl bg-gray-50 border-gray-100 h-14 px-5 shadow-inner" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <Label htmlFor="phone" className="text-[#3A3A3A] font-bold">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+91 98765 43210" className="rounded-xl bg-gray-50 border-gray-100 h-14 px-5 shadow-inner" />
            </div>
            <div className="space-y-3">
              <Label htmlFor="subject" className="text-[#3A3A3A] font-bold">Subject</Label>
              <Input id="subject" required placeholder="How can we help?" className="rounded-xl bg-gray-50 border-gray-100 h-14 px-5 shadow-inner" />
            </div>
          </div>
          <div className="space-y-3">
            <Label htmlFor="message" className="text-[#3A3A3A] font-bold">Message</Label>
            <Textarea id="message" required placeholder="Write your message here..." className="rounded-xl bg-gray-50 border-gray-100 min-h-[160px] p-5 shadow-inner resize-none" />
          </div>
          <Button type="submit" size="lg" className="w-full sm:w-auto px-12 py-8 rounded-xl text-base font-bold uppercase tracking-widest bg-primary hover:bg-primary/90 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-primary/20 text-white mt-8">
            Send Message
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
