import type { Metadata } from 'next'
import { SignupView } from '@/modules/auth/views/SignupView'

export const metadata: Metadata = {
  title: 'Create Account',
}

export default function SignupPage() {
  return <SignupView />
}
