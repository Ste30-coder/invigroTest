'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function InventoryPagination() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 px-4 pb-8">
      <div className="text-xs font-bold text-gray-400">
        Showing <span className="text-primary">1 to 4</span> of{' '}
        <span className="text-primary">1,284</span> entries
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          className="p-2 text-gray-300 hover:text-primary transition-colors"
        >
          <ChevronLeft size={18} />
        </Button>

        <div className="flex items-center gap-1">
          {[1, 2, 3, '...', 32].map((page, i) => (
            <Button
              key={i}
              variant="ghost"
              className={cn(
                'w-10 h-10 rounded-xl font-bold text-sm transition-all p-0',
                page === 1
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary hover:text-white'
                  : 'text-gray-400 hover:text-primary hover:bg-gray-100'
              )}
            >
              {page}
            </Button>
          ))}
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="p-2 text-gray-400 hover:text-primary transition-colors"
        >
          <ChevronRight size={18} />
        </Button>
      </div>
    </div>
  );
}