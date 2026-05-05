'use client'

import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { toast } from 'sonner'
import { signupSchema, type SignupInput } from '@invigro/shared'
import { useSignup } from '../hooks/use-signup'
import { Eye, EyeOff, Lock, Mail, User } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { BrandLogo } from '@/components/ui/BrandLogo'

export function SignupForm() {
  const router = useRouter()
  const { mutate: signup, isPending } = useSignup()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: { name: '', email: '', password: '' },
  })

  const onSubmit = (values: SignupInput) => {
    signup(values, {
      onSuccess: () => {
        toast.success('Welcome to Invigro!')
        router.push('/')
      },
      onError: (error) => {
        toast.error(error.message || 'Signup failed')
      },
    })
  }

  return (
    <Card className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <CardHeader className="text-center p-10 pb-0">
        <div className="flex justify-center mb-6">
          <BrandLogo />
        </div>
        <CardTitle className="text-3xl font-extrabold text-gray-900 mb-2">Create Account</CardTitle>
        <CardDescription className="text-gray-400 text-sm">Join the Invigro family today.</CardDescription>
      </CardHeader>

      <CardContent className="p-10">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <Label className="block text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Full Name</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
                <User size={18} />
              </div>
              <Input
                {...register('name')}
                type="text"
                placeholder="John Doe"
                className="block w-full pl-12 pr-4 py-6 bg-gray-50 border-transparent rounded-2xl text-black focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none h-14"
                disabled={isPending}
              />
            </div>
            {errors.name && <p className="mt-1 text-xs text-red-500 px-1">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label className="block text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Email Address</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
                <Mail size={18} />
              </div>
              <Input
                {...register('email')}
                type="email"
                placeholder="name@example.com"
                className="block w-full pl-12 pr-4 py-6 bg-gray-50 border-transparent rounded-2xl text-black focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none h-14"
                disabled={isPending}
              />
            </div>
            {errors.email && <p className="mt-1 text-xs text-red-500 px-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <Label className="block text-xs font-bold text-gray-500 uppercase tracking-widest px-1">Password</Label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 z-10">
                <Lock size={18} />
              </div>
              <Input
                {...register('password')}
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="block w-full pl-12 pr-12 py-6 bg-gray-50 border-transparent rounded-2xl text-black focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none h-14"
                disabled={isPending}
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
            {errors.password && <p className="mt-1 text-xs text-red-500 px-1">{errors.password.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="w-full bg-primary text-white py-7 rounded-2xl font-bold text-lg hover:bg-brand-maroon-dark shadow-lg shadow-primary/20 transition-all active:scale-[0.98] disabled:opacity-70 flex items-center justify-center h-auto"
          >
            {isPending ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              'Create Account'
            )}
          </Button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Already have an account?{' '}
            <Button variant="link" asChild className="font-bold text-primary hover:underline p-0 h-auto">
              <Link href="/login">Sign In</Link>
            </Button>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
