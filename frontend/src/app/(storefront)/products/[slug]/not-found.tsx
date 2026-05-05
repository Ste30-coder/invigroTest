import Link from 'next/link'
import { PackageX } from 'lucide-react'
import { StateMessage } from '@/components/state-message'
import { Button } from '@/components/ui/button'

// Rendered when the PDP page calls notFound() — i.e. the slug doesn't match any product.
// Next.js auto-wires this file to any notFound() call in the same segment.
export default function ProductNotFound() {
  return (
    <div className="flex flex-col items-center gap-6 py-16">
      <StateMessage
        icon={PackageX}
        title="Product not found"
        description="This product may have been removed or the link is incorrect."
      />
      <Button asChild variant="outline">
        <Link href="/products">Back to products</Link>
      </Button>
    </div>
  )
}
