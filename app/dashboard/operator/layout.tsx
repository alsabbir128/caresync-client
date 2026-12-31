import { requirePageRole } from '@/lib/guards'

export default async function OperatorLayout({ children }: { children: React.ReactNode }) {
  await requirePageRole('operator')
  return children
}
