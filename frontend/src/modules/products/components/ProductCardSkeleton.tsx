import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

// Matches ProductCard shape so the layout doesn't shift when real data loads in.
// Rendered by ProductGrid while React Query is fetching.
export function ProductCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <Skeleton className="aspect-square w-full rounded-none" />
      <CardContent className="space-y-3 p-4">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-6 w-1/3" />
      </CardContent>
    </Card>
  )
}
