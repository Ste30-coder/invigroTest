'use client'

import React, { useState, useMemo } from 'react'
import Link from 'next/link'
import { ChevronRight, SlidersHorizontal, LayoutGrid, List } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Product } from '@/lib/data/products'
import { ShopFilters, SortOption, filterProducts, sortProducts, paginateProducts } from '../lib/shop-filters'
import { ProductCard } from '@/components/shared/ProductCard'
import { ShopSidebar } from './ShopSidebar'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ScrollArea } from '@/components/ui/scroll-area'

interface ShopClientProps {
  initialProducts: Product[]
}

export function ShopClient({ initialProducts }: ShopClientProps) {
  const [filters, setFilters] = useState<ShopFilters>({})
  const [sortBy, setSortBy] = useState<SortOption>('best-selling')
  const [perPage, setPerPage] = useState(12)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false)

  const filtered = useMemo(() => filterProducts(initialProducts, filters), [initialProducts, filters])
  const sorted = useMemo(() => sortProducts(filtered, sortBy), [filtered, sortBy])
  const totalPages = Math.ceil(sorted.length / perPage) || 1

  // Reset page if it exceeds new total pages
  if (currentPage > totalPages && totalPages > 0) {
    setCurrentPage(1)
  }

  const paginated = useMemo(() => paginateProducts(sorted, currentPage, perPage), [sorted, currentPage, perPage])

  const handleFilterChange = (key: keyof ShopFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: prev[key] === value ? undefined : value }))
    setCurrentPage(1)
  }

  const handleClearFilters = () => {
    setFilters({})
    setCurrentPage(1)
  }

  const startCount = sorted.length === 0 ? 0 : (currentPage - 1) * perPage + 1
  const endCount = Math.min(currentPage * perPage, sorted.length)

  return (
    <>
      {/* TOOLBAR */}
      <section className="bg-brand-beige py-4 sm:py-6 border-b border-gray-100 sticky top-[72px] z-40">
        <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto overflow-x-auto hide-scrollbar pb-1 sm:pb-0">
            
            {/* Mobile Filter Sheet Trigger */}
            <div className="lg:hidden">
              <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2 font-medium text-base hover:text-primary transition-colors text-black p-0 hover:bg-transparent">
                    <SlidersHorizontal size={20} />
                    <span>Filter</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[300px] sm:w-[400px] p-0 flex flex-col">
                  <SheetHeader className="p-6 border-b text-left">
                    <SheetTitle className="text-2xl font-black text-[#3A3A3A]">Filters</SheetTitle>
                  </SheetHeader>
                  <ScrollArea className="flex-1 px-6">
                    <div className="py-6">
                      <ShopSidebar filters={filters} onFilterChange={handleFilterChange} isMobile />
                    </div>
                  </ScrollArea>
                  <div className="p-6 border-t flex gap-3 bg-white">
                    <Button variant="outline" className="flex-1 rounded-full font-bold" onClick={handleClearFilters}>Clear</Button>
                    <Button className="flex-1 rounded-full font-bold bg-primary text-white" onClick={() => setIsMobileFiltersOpen(false)}>Apply Filters</Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Desktop Filter Scroll Trigger (Optional behavior, currently just static text or opens drawer if we want) */}
            <div className="hidden lg:flex items-center gap-2 font-medium text-lg text-black">
              <SlidersHorizontal size={20} />
              <span>Filter</span>
            </div>

            <div className="flex items-center gap-2 pl-4 sm:pl-6 border-l border-gray-300">
              <ToggleGroup type="single" value={viewMode} onValueChange={(v) => v && setViewMode(v as 'grid' | 'list')}>
                <ToggleGroupItem value="grid" aria-label="Toggle grid" className="data-[state=on]:text-primary data-[state=on]:bg-primary/10 rounded-lg">
                  <LayoutGrid size={20} />
                </ToggleGroupItem>
                <ToggleGroupItem value="list" aria-label="Toggle list" className="data-[state=on]:text-primary data-[state=on]:bg-primary/10 rounded-lg">
                  <List size={20} />
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
            <div className="pl-4 sm:pl-6 border-l border-gray-300 font-medium text-xs sm:text-sm text-[#3A3A3A] whitespace-nowrap">
              Showing {startCount}–{endCount} of {sorted.length} results
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 font-medium text-[#3A3A3A] w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-3">
              <span className="text-sm">Show</span>
              <Select value={perPage.toString()} onValueChange={(v) => { setPerPage(Number(v)); setCurrentPage(1); }}>
                <SelectTrigger className="w-[70px] bg-white border-0 shadow-sm rounded-lg h-10 font-bold">
                  <SelectValue placeholder="12" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="8">8</SelectItem>
                  <SelectItem value="12">12</SelectItem>
                  <SelectItem value="16">16</SelectItem>
                  <SelectItem value="24">24</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm hidden sm:inline">Sort by</span>
              <Select value={sortBy} onValueChange={(v: SortOption) => { setSortBy(v); setCurrentPage(1); }}>
                <SelectTrigger className="w-[140px] sm:w-[160px] bg-white border-0 shadow-sm rounded-lg h-10 font-bold text-xs sm:text-sm">
                  <SelectValue placeholder="Best Selling" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="best-selling">Best Selling</SelectItem>
                  <SelectItem value="newest">Newest</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="name-asc">Alphabetical: A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT AREA */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-8 py-10 sm:py-16 flex flex-col lg:flex-row gap-10">
        
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-[280px] flex-shrink-0">
          <ShopSidebar filters={filters} onFilterChange={handleFilterChange} />
        </div>

        {/* Product Grid */}
        <div className="flex-grow">
          {paginated.length > 0 ? (
            <div className={cn(
              "gap-4 sm:gap-8",
              viewMode === 'grid' 
                ? "grid grid-cols-2 lg:grid-cols-3" 
                : "flex flex-col space-y-6"
            )}>
              {paginated.map((product) => (
                <Link key={product.id} href={`/product/${product.id}`} className="block h-full">
                  <ProductCard product={product} viewMode={viewMode} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-32 text-center flex flex-col items-center justify-center bg-gray-50 rounded-3xl">
              <h3 className="text-2xl font-black text-[#3A3A3A] mb-2">No products found</h3>
              <p className="text-gray-500 font-medium mb-6">Try adjusting your filters or search criteria.</p>
              <Button onClick={handleClearFilters} className="rounded-full px-8 font-bold">Clear Filters</Button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-16 sm:mt-20 flex justify-center items-center gap-2 sm:gap-4 flex-wrap">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="bg-brand-beige border-none text-black hover:bg-primary hover:text-white transition-all h-10 w-10 disabled:opacity-50"
              >
                <ChevronRight className="rotate-180" size={16} />
              </Button>
              
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <Button
                  key={n}
                  variant={currentPage === n ? 'default' : 'outline'}
                  onClick={() => setCurrentPage(n)}
                  className={cn(
                    "w-10 h-10 flex items-center justify-center rounded-lg font-bold transition-all border-none",
                    currentPage === n ? "bg-primary text-white shadow-lg hover:bg-brand-maroon-dark" : "bg-brand-beige text-black hover:bg-primary hover:text-white"
                  )}
                >
                  {n}
                </Button>
              ))}
              
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="bg-brand-beige border-none text-black hover:bg-primary hover:text-white transition-all h-10 w-10 disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
