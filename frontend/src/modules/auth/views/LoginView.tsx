import Link from 'next/link'
import { LoginForm } from '../components/LoginForm'

// Server Component — no 'use client' needed.
// Just arranges static JSX around the client-side form.
// Keeps the JS bundle smaller (only LoginForm ships to the browser).
export function LoginView() {
  return <LoginForm />
}
