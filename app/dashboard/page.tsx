import { redirect } from 'next/navigation'
import { dashboardPath } from '@/lib/constants'
import { getServerSession } from '@/lib/api-server'

export default async function DashboardIndexPage() {
  const session = await getServerSession()
  redirect(session ? dashboardPath(session.role) : '/login?next=/dashboard')
}
