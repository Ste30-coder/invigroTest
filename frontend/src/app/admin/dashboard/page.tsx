import { DashboardView } from '@/modules/admin/views/DashboardView'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | Admin Portal',
  description: 'Invigro administration dashboard overview.',
}

export default function DashboardPage() {
  return <DashboardView />
}
