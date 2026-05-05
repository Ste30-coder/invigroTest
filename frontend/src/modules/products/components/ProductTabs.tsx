'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import type { Product } from '@/lib/data/products'
import { Button } from '@/components/ui/button'

const PROMO_IMG = '/images/home/promo_puppy_express_1776403131259.png'

interface ProductTabsProps {
  product: Product
}

export function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState('description')

  return (
    <div className="border-t border-gray-200 pt-12">
      <div className="flex justify-start md:justify-center gap-6 md:gap-12 mb-8 md:mb-12 overflow-x-auto hide-scrollbar pb-2">
        {['Description', 'Additional Information', `Reviews [${product.reviews}]`].map((tab) => {
          const tabId = tab.toLowerCase().split(' ')[0]
          return (
            <Button
              key={tabId}
              variant="ghost"
              onClick={() => setActiveTab(tabId)}
              className={`text-lg md:text-2xl font-bold transition-all h-auto p-0 hover:bg-transparent whitespace-nowrap ${activeTab === tabId ? 'text-black border-b-2 border-primary rounded-none pb-1' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {tab}
            </Button>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-6 text-sm text-gray-500 leading-loose">
          {activeTab === 'description' && (
            <>
              <h3 className="text-2xl font-bold text-primary mb-4">Nurturing Vitality from Within</h3>
              <p>{product.fullDescription}</p>
              <ul className="space-y-2 list-none">
                <li className="flex items-center gap-2 text-black"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Grain-free formula for sensitive stomachs</li>
                <li className="flex items-center gap-2 text-black"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> Rich in Omega-3 for skin and joint health</li>
                <li className="flex items-center gap-2 text-black"><div className="w-1.5 h-1.5 bg-primary rounded-full"></div> No artificial preservatives, colors, or flavors</li>
              </ul>
            </>
          )}
          {activeTab === 'additional' && (
            <p className="text-black font-medium">Additional technical information for {product.name} would go here.</p>
          )}
          {activeTab === 'reviews' && (
            <p className="text-black font-medium">Customer reviews and detailed feedback for {product.name} would go here.</p>
          )}
        </div>
        <div className="relative rounded-2xl overflow-hidden shadow-lg h-[300px]">
          <Image src={PROMO_IMG} alt="Special Dog Promo" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary/20 flex flex-col justify-center p-12 text-white">
            <h4 className="text-3xl font-bold mb-2">Is Your Doggie frequently suffering from <br /> <span className="text-white underline decoration-white font-black italic">Digestion Problems?</span></h4>
          </div>
        </div>
      </div>
    </div>
  )
}
