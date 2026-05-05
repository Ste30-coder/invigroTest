import type { LucideIcon } from 'lucide-react'
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

type StateMessageProps = {
  icon: LucideIcon
  title: string
  description?: string
}

// Reusable centered state block for "empty", "error", and similar situations.
// Wraps shadcn's Empty primitive with a simple icon + title + description API.
// Use it anywhere a query returns no data, fails, or a section needs a friendly placeholder.
export function StateMessage({ icon: Icon, title, description }: StateMessageProps) {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Icon />
        </EmptyMedia>
        <EmptyTitle>{title}</EmptyTitle>
        {description && <EmptyDescription>{description}</EmptyDescription>}
      </EmptyHeader>
    </Empty>
  )
}
