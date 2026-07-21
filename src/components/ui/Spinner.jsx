import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/cn'

export default function Spinner({ className, size = 'md' }) {
  const sizes = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8' }
  return <Loader2 className={cn('animate-spin text-brand-500', sizes[size], className)} />
}
