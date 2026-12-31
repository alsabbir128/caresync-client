import { redirect } from 'next/navigation'
import { dashboardPath } from '@/lib/constants'
import { getServerSession } from '@/lib/api-server'
import type { Role, SessionUser } from '@/lib/types'

/** Server-side guard for dashboard sections: verifies the session and the account's current role. */
export async function requirePageRole(role: Role): Promise<SessionUser> {
  const session = await getServerSession()
  if (!session) redirect('/login?next=/dashboard')
  if (session.status !== 'active') redirect('/login')
  if (session.role !== role) redirect(dashboardPath(session.role))
  return session
}
