import React from 'react'
import { cn } from '@/lib/utils'

const FUNNEL = [
  { label: 'Pending', count: 48, color: 'border-amber-400' },
  { label: 'Confirmed', count: 32, color: 'border-amber-600' },
  { label: 'Shipped', count: 124, color: 'border-green-400' },
  { label: 'Delivered', count: 892, color: 'border-green-600' },
  { label: 'Returned', count: 12, color: 'border-red-600' }
]

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function OrderStatusFunnel() {
  return (
    <Card className="p-6 rounded-2xl shadow-sm mb-6 border-none bg-white">
      <CardHeader className="p-0 mb-6">
        <CardTitle className="text-lg font-bold text-black">Order Status Funnel</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-3">
          {FUNNEL.map((item) => (
            <div 
              key={item.label}
              className={cn(
                "bg-white border-l-4 p-4 rounded-xl flex justify-between items-center shadow-sm transition-all hover:translate-x-1 cursor-pointer",
                item.color
              )}
            >
              <span className="font-bold text-xs text-gray-500">{item.label}</span>
              <span className="text-lg font-black text-black">{item.count}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
