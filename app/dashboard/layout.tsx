import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { DashboardShell } from '@/components/dashboard/dashboard-shell'
import { getServerSession } from '@/lib/api-server'

export const metadata: Metadata = {
  title: {
    default: 'Dashboard',
    template: '%s | CareSync Dashboard',
  },
  robots: { index: false, follow: false },
}

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession()
  if (!session) redirect('/login?next=/dashboard')
  return <DashboardShell user={session}>{children}</DashboardShell>
}
