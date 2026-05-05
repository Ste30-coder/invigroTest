'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Eye, EyeOff, Lock, User } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function AdminLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Demo Auth Logic
    setTimeout(() => {
      if (email === 'admin@invigro.com' && password === 'admin123') {
        document.cookie = "access_token=admin_demo_session; path=/; max-age=3600"
        router.push('/admin/dashboard')
      } else {
        setError('Invalid email or password. Please try again.')
        setIsLoading(false)
      }
    }, 1000)
  }

  return (
    <Card className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <CardHeader className="text-center p-10 pb-0">
        <div className="flex justify-center mb-6">
          <BrandLogo />
        </div>
        <CardTitle className="text-3xl font-extrabold text-gray-900 mb-2">Admin Login</CardTitle>
        <CardDescription className="text-gray-400 text-sm">Welcome back! Please enter your details.</CardDescription>
      </CardHeader>

      <CardContent className="p-10">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg animate-in fade-in slide-in-from-top-1">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label className="block text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
                <User size={18} />
              </div>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@invigro.com"
                className="block w-full pl-12 pr-4 py-6 bg-gray-50 border-transparent rounded-2xl text-black focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none h-14"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <Label className="block text-xs font-bold text-gray-500 uppercase tracking-widest">Password</Label>
              <Button variant="link" type="button" className="text-xs font-bold text-primary hover:underline p-0 h-auto">Forgot Password?</Button>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
                <Lock size={18} />
              </div>
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="block w-full pl-12 pr-12 py-6 bg-gray-50 border-transparent rounded-2xl text-black focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none h-14"
                required
              />
              <Button
                variant="ghost"
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 hover:bg-transparent h-auto"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </Button>
            </div>
          </div>

          <div className="flex items-center space-x-3 px-1">
            <Checkbox id="remember" className="w-5 h-5 rounded-lg border-gray-300 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all" />
            <Label htmlFor="remember" className="text-sm font-medium text-gray-400 cursor-pointer">Remember me for 30 days</Label>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary text-white py-3 rounded-2xl font-bold text-lg hover:bg-brand-maroon-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center space-x-3 h-auto"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <span>Log In</span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
