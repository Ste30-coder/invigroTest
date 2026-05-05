'use client'

import React, { useState } from 'react'
import { SlidersHorizontal, LayoutGrid, List, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export function ShopToolbar() {
  const [viewType, setViewType] = useState<'grid' | 'list'>('grid')

  return (
    <section className="bg-brand-beige py-6 border-b border-gray-100">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-wrap justify-between items-center gap-6">
        <div className="flex items-center gap-6">
          <Button variant="ghost" className="flex items-center gap-3 font-medium text-lg hover:text-primary transition-colors text-black p-0 hover:bg-transparent">
            <SlidersHorizontal size={20} />
            <span>Filter</span>
          </Button>
          <div className="flex items-center gap-4 pl-6 border-l border-gray-400">
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setViewType('grid')}
              className={cn("hover:bg-transparent", viewType === 'grid' ? "text-black" : "text-gray-400")}
            >
              <LayoutGrid size={24} />
            </Button>
            <Button 
              variant="ghost"
              size="icon"
              onClick={() => setViewType('list')}
              className={cn("hover:bg-transparent", viewType === 'list' ? "text-black" : "text-gray-400")}
            >
              <List size={24} />
            </Button>
          </div>
          <div className="pl-6 border-l border-gray-400 font-medium text-sm text-black">
            Showing 1–12 of 32 results
          </div>
        </div>

        <div className="flex items-center gap-6 font-medium text-black">
          <div className="flex items-center gap-4">
            <span>Show</span>
            <div className="bg-white px-4 py-3 text-gray-400 rounded-md shadow-sm">12</div>
          </div>
          <div className="flex items-center gap-4">
            <span>Sort by</span>
            <div className="bg-white px-4 py-3 text-gray-400 min-w-[150px] flex justify-between items-center cursor-pointer rounded-md shadow-sm">
              <span>Best Selling</span>
              <ChevronRight className="rotate-90" size={16} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
