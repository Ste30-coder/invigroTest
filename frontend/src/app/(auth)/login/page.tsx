import type { Metadata } from 'next'
import { LoginView } from '@/modules/auth/views/LoginView'

export const metadata: Metadata = {
  title: 'Sign In',
}

export default function LoginPage() {
  return <LoginView />
}
