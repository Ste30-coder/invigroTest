import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Reset password',
}

// Placeholder — Phase 2 Module 1 (Auth).
// Landing page for the email reset link. Reads `token` from search params,
// shows a new-password form, POSTs to /auth/reset-password with token + password.
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function ResetPasswordPage() {
  return (
    <Card className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
      <CardHeader className="text-center p-10 pb-0">
        <CardTitle className="text-3xl font-extrabold text-gray-900 mb-2">Reset Password</CardTitle>
        <CardDescription className="text-gray-400 text-sm">Enter your new password below.</CardDescription>
      </CardHeader>
      <CardContent className="p-10 space-y-6">
        <div className="space-y-4">
          <Input type="password" placeholder="New Password" className="h-14 rounded-2xl bg-gray-50 border-transparent focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5" />
          <Input type="password" placeholder="Confirm Password" className="h-14 rounded-2xl bg-gray-50 border-transparent focus-visible:bg-white focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/5" />
        </div>
        <Button className="w-full bg-primary text-white py-7 rounded-2xl font-bold text-lg h-auto hover:bg-brand-maroon-dark">
          Reset Password
        </Button>
      </CardContent>
    </Card>
  )
}
