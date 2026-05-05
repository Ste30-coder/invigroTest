import React from 'react'
import { ShopHero } from '../components/ShopHero'
import { ShopClient } from '../components/ShopClient'
import { ALL_PRODUCTS } from '@/lib/data/products'

export function ShopView() {
  return (
    <div className="bg-white">
      <ShopHero />
      <ShopClient initialProducts={ALL_PRODUCTS} />
    </div>
  )
}
