import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Forgot password',
}

// Placeholder — Phase 2 Module 1 (Auth).
// Form to request a password reset email. On submit, POST /auth/forgot-password
// with the email; backend emails a reset link that lands on /reset-password?token=...
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function ForgotPasswordPage() {
  return (
    <Card className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <CardHeader className="text-center p-10 pb-0">
        <CardTitle className="text-3xl font-extrabold text-gray-900 mb-2">Forgot Password</CardTitle>
        <CardDescription className="text-gray-400 text-sm">Enter your email to receive a reset link.</CardDescription>
      </CardHeader>
      <CardContent className="p-10 space-y-6">
        <div className="space-y-2">
          <Input type="email" placeholder="name@example.com" className="h-14 rounded-2xl bg-gray-50 border-transparent focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5" />
        </div>
        <Button className="w-full bg-primary text-white py-7 rounded-2xl font-bold text-lg h-auto hover:bg-brand-maroon-dark">
          Send Reset Link
        </Button>
        <div className="text-center">
          <Button variant="link" asChild className="text-primary font-bold p-0 h-auto">
            <Link href="/login">Back to Login</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
