import { cn } from '@/lib/cn'

export default function Skeleton({ className }) {
  return <div className={cn('skeleton-shimmer', className)} />
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-3xl bg-white border border-ink-100 overflow-hidden">
      <Skeleton className="aspect-square w-full rounded-none" />
      <div className="p-3 space-y-2">
        <Skeleton className="h-3 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-4 w-1/3" />
      </div>
    </div>
  )
}
