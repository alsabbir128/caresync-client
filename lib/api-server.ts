import { cookies } from 'next/headers'
import type { SessionUser } from '@/lib/types'

export const API_URL = (process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000').replace(
  /\/+$/,
  ''
)

/**
 * Calls the CareSync API from server components, forwarding the visitor's session cookie,
 * and returns `null` for any non-2xx or network failure so pages can fall back gracefully.
 */
export async function serverApi<T>(path: string, init: RequestInit = {}): Promise<T | null> {
  const cookieStore = await cookies()
  const headers = new Headers(init.headers)
  const cookieHeader = cookieStore.toString()
  if (cookieHeader) headers.set('cookie', cookieHeader)

  try {
    const response = await fetch(`${API_URL}${path}`, { ...init, headers, cache: 'no-store' })
    if (!response.ok) return null
    return (await response.json()) as T
  } catch (error) {
    console.log('[v0] API request failed:', path, (error as Error).message)
    return null
  }
}

export async function getServerSession(): Promise<SessionUser | null> {
  const data = await serverApi<{ user: SessionUser | null }>('/api/auth/me')
  return data?.user ?? null
}
