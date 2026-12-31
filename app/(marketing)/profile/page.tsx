import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { ProfileForm } from '@/components/profile-form'
import { getServerSession, serverApi } from '@/lib/api-server'
import type { SessionUser } from '@/lib/types'

interface ProfileUser extends SessionUser {
  phone: string | null
  bio: string | null
  createdAt: string
  provider: string
}

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'My Profile',
  description: 'Manage your CareSync profile, contact details and profile photo.',
}

export default async function ProfilePage() {
  const session = await getServerSession()
  if (!session) redirect('/login?next=/profile')

  const data = await serverApi<{ user: ProfileUser | null }>('/api/auth/me')
  if (!data?.user) redirect('/login')

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="shell py-8 sm:py-10">
          <p className="eyebrow text-teal">Account settings</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold text-balance sm:text-4xl">My profile</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Keep your contact details and photo current so specialists and receipts always carry the right
            information.
          </p>
        </div>
      </section>
      <section className="py-8 sm:py-10">
        <div className="shell">
          <ProfileForm user={data.user} />
        </div>
      </section>
    </>
  )
}
