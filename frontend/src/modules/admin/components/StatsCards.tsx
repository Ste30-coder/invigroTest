import React from 'react'
import { ShoppingBag, DollarSign, UserPlus, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

const STATS = [
  {
    label: 'Orders today',
    value: '142',
    change: '+12%',
    icon: ShoppingBag,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-600',
    isUrgent: false
  },
  {
    label: 'Revenue today',
    value: '$4,820',
    change: '+8%',
    icon: DollarSign,
    iconBg: 'bg-amber-50',
    iconColor: 'text-amber-600',
    isUrgent: false
  },
  {
    label: 'New customers',
    value: '18',
    change: '+24',
    icon: UserPlus,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-600',
    isUrgent: false
  },
  {
    label: 'Low stock alerts',
    value: '7 items',
    change: 'Urgent',
    icon: AlertTriangle,
    iconBg: 'bg-red-100/20',
    iconColor: 'text-red-400',
    isUrgent: true
  }
]

import { Card, CardContent } from '@/components/ui/card'

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {STATS.map((stat, i) => (
        <Card 
          key={i} 
          className={cn(
            "rounded-2xl shadow-sm relative overflow-hidden transition-all hover:translate-y-[-2px] border-none",
            stat.isUrgent ? "bg-primary text-white" : "bg-white text-black"
          )}
        >
          <CardContent className="p-5">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2.5 rounded-xl", stat.isUrgent ? "bg-white/10" : stat.iconBg)}>
                <stat.icon size={18} className={cn(stat.isUrgent ? "text-white" : stat.iconColor)} />
              </div>
              <div className={cn(
                "px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-tighter",
                stat.isUrgent ? "bg-white/10 text-white" : "bg-green-50 text-green-600"
              )}>
                {stat.change}
              </div>
            </div>
            <p className={cn("text-[10px] font-bold uppercase tracking-widest mb-1", stat.isUrgent ? "text-white/60" : "text-gray-400")}>
              {stat.label}
            </p>
            <h3 className="text-2xl font-black">{stat.value}</h3>
            
            {/* Subtle accent line for non-urgent cards */}
            {!stat.isUrgent && <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-50"></div>}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
