import Link from 'next/link'
import { SignupForm } from '../components/SignupForm'

// Server Component — just composition.
// SignupForm is the only 'use client' piece; this wrapper stays on the server.
export function SignupView() {
  return <SignupForm />
}
