import React from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Star } from 'lucide-react'
import { ShopFilters } from '../lib/shop-filters'

interface ShopSidebarProps {
  filters: ShopFilters
  onFilterChange: (key: keyof ShopFilters, value: any) => void
  isMobile?: boolean
}

export function ShopSidebar({ filters, onFilterChange, isMobile }: ShopSidebarProps) {
  return (
    <aside className={cn(
      "flex-shrink-0 rounded-xl h-fit",
      !isMobile && "bg-brand-cream p-8 border border-gray-100"
    )}>
      {!isMobile && (
        <div className="mb-10">
          <h4 className="text-2xl font-bold mb-1 text-[#3A3A3A]">Filters</h4>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">REFINE SELECTION</p>
        </div>
      )}

      <div className="space-y-10">
        {/* Category */}
        <div>
          <h5 className="font-bold flex items-center gap-2 mb-6 text-primary">
            <span className="w-2 h-2 rounded-full bg-primary/20 flex items-center justify-center">
              <span className="w-1 h-1 rounded-full bg-primary"></span>
            </span>
            Category
          </h5>
          <ul className="space-y-4 text-sm font-medium">
            {['Dog Food', 'Cat Food', 'Accessories-Dogs', 'Accessories-Cats'].map((cat) => {
              const isActive = filters.category === cat
              return (
                <li 
                  key={cat} 
                  onClick={() => onFilterChange('category', cat)}
                  className="flex items-center gap-3 cursor-pointer hover:text-primary transition-colors text-black"
                >
                  <div className={cn("w-4 h-4 border rounded flex items-center justify-center transition-colors", isActive ? "bg-primary border-primary" : "border-gray-300")}>
                    {isActive && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                  </div>
                  <span className={isActive ? "text-primary font-bold" : "text-gray-500"}>{cat}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Life Stage */}
        <div>
          <h5 className="font-bold mb-6 text-[#3A3A3A]">Life Stage</h5>
          <ul className="space-y-4 text-sm font-medium">
            {['Puppy/Kitten', 'Adult', 'Senior'].map((stage) => {
              const isActive = filters.lifeStage === stage
              return (
                <li 
                  key={stage} 
                  onClick={() => onFilterChange('lifeStage', stage)}
                  className="flex items-center gap-3 cursor-pointer hover:text-primary transition-colors text-black"
                >
                  <div className={cn("w-4 h-4 border rounded-full flex items-center justify-center transition-colors", isActive ? "bg-primary border-primary" : "border-gray-300")}>
                    {isActive && <div className="w-1.5 h-1.5 bg-white rounded-full"></div>}
                  </div>
                  <span className={isActive ? "text-primary font-bold" : "text-gray-500"}>{stage}</span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Weight */}
        <div>
          <h5 className="font-bold mb-6 text-[#3A3A3A]">Weight</h5>
          <div className="flex flex-wrap gap-2">
            {['1kg', '2kg', '5kg', '10kg'].map((w) => {
              const isActive = filters.weight === w
              return (
                <Button 
                  key={w} 
                  variant={isActive ? 'default' : 'outline'} 
                  onClick={() => onFilterChange('weight', w)}
                  className={cn(
                    "px-4 py-2 h-auto text-xs font-bold rounded-full transition-all border shadow-none",
                    isActive ? "bg-primary text-white border-primary hover:bg-brand-maroon-dark" : "bg-white text-gray-500 border-gray-200 hover:border-primary hover:bg-transparent"
                  )}
                >
                  {w}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <h5 className="font-bold mb-6 text-[#3A3A3A]">Price Range</h5>
          <div className="h-1.5 bg-gray-200 rounded-full relative mb-4">
            <div className="absolute left-0 right-1/4 h-full bg-primary rounded-full"></div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-2 border-white rounded-full shadow-md cursor-pointer"></div>
            <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-2 border-white rounded-full shadow-md cursor-pointer"></div>
          </div>
          <div className="flex justify-between text-xs font-bold text-gray-400">
            <span>Rs. 0</span>
            <span>Rs. 10000+</span>
          </div>
        </div>

        {/* Rating */}
        <div>
          <h5 className="font-bold mb-6 text-[#3A3A3A]">Rating</h5>
          <Button 
            variant="ghost" 
            onClick={() => onFilterChange('rating', filters.rating === 4 ? undefined : 4)}
            className={cn("flex items-center gap-2 transition-opacity p-0 h-auto", filters.rating === 4 ? "opacity-100" : "opacity-60 hover:opacity-100 hover:bg-transparent")}
          >
            <div className="flex text-brand-yellow">
              {Array(5).fill(0).map((_, i) => <Star key={i} size={14} fill={i < 4 ? "currentColor" : "none"} className={i >= 4 ? "text-gray-300" : ""} />)}
            </div>
            <span className={cn("text-xs font-bold uppercase tracking-widest", filters.rating === 4 ? "text-primary" : "text-gray-400")}>& Up</span>
          </Button>
        </div>
      </div>
    </aside>
  )
}
