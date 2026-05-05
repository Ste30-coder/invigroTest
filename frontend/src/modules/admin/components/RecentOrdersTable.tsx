import React from 'react'
import { cn } from '@/lib/utils'

const ORDERS = [
  { id: '#INV-9821', customer: 'Sarah Miller', avatar: 'SM', color: 'bg-pink-100 text-pink-600', amount: '$185.00', status: 'Delivered', time: '2 mins ago' },
  { id: '#INV-9820', customer: 'James Bennett', avatar: 'JB', color: 'bg-blue-100 text-blue-600', amount: '$42.50', status: 'Pending', time: '14 mins ago' },
  { id: '#INV-9819', customer: 'Linda Wu', avatar: 'LW', color: 'bg-indigo-100 text-indigo-600', amount: '$215.10', status: 'Shipped', time: '38 mins ago' },
  { id: '#INV-9818', customer: 'Robert King', avatar: 'RK', color: 'bg-emerald-100 text-emerald-600', amount: '$112.00', status: 'Delivered', time: '1 hr ago' },
]

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export function RecentOrdersTable() {
  return (
    <Card className="p-6 rounded-2xl shadow-sm border-none bg-white">
      <CardHeader className="p-0 mb-6 flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-bold text-black">Recent Orders</CardTitle>
        <Button variant="link" className="text-[10px] font-black uppercase text-primary tracking-widest border-b-2 border-primary p-0 h-auto rounded-none hover:no-underline">
          View all orders
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[9px] font-black uppercase tracking-widest text-gray-400 border-b border-gray-50">
                <th className="pb-3 font-black">Order ID</th>
                <th className="pb-3 font-black">Customer</th>
                <th className="pb-3 font-black">Amount</th>
                <th className="pb-3 font-black">Status</th>
                <th className="pb-3 font-black">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {ORDERS.map((order) => (
                <tr key={order.id} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 font-bold text-xs text-black">{order.id}</td>
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-black text-[10px] shadow-sm", order.color)}>
                        {order.avatar}
                      </div>
                      <span className="font-bold text-xs text-black">{order.customer}</span>
                    </div>
                  </td>
                  <td className="py-3 font-bold text-xs text-black">{order.amount}</td>
                  <td className="py-3">
                    <div className={cn(
                      "px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter inline-block",
                      order.status === 'Delivered' ? "bg-green-50 text-green-600" :
                      order.status === 'Pending' ? "bg-amber-50 text-amber-600" :
                      "bg-blue-50 text-blue-600"
                    )}>
                      {order.status}
                    </div>
                  </td>
                  <td className="py-3 text-[10px] font-bold text-gray-400">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
