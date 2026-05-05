import { AdminLoginView } from '@/modules/admin/views/AdminLoginView'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Admin Login | Invigro',
  description: 'Authorized access to the Invigro administration portal.',
}

export default function AdminLoginPage() {
  return <AdminLoginView />
}
