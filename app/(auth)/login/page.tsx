import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { LoginForm } from '@/components/auth/login-form'
import { dashboardPath } from '@/lib/constants'
import { getServerSession, serverApi } from '@/lib/api-server'

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your CareSync patient, specialist or administrator account.',
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const session = await getServerSession()
  if (session) redirect(dashboardPath(session.role))

  const params = await searchParams
  const read = (key: string) => {
    const value = params[key]
    return Array.isArray(value) ? value[0] : value
  }

  const providers = await serverApi<{ google: boolean }>('/api/auth/providers')
  const googleEnabled = Boolean(providers?.google)
  const next = read('next')
  const oauthError = read('oauth')

  return <LoginForm next={next} googleEnabled={googleEnabled} oauthError={oauthError} />
}
