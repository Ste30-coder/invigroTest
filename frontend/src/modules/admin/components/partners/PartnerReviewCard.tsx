import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, User } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { pendingApplication } from '../../data/admin-partners'

export function PartnerReviewCard() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden">
      <CardContent className="p-5 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-14 w-14 border-2 border-white shadow-md">
              <AvatarImage src={pendingApplication.avatar} alt={pendingApplication.businessName} />
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
            <div className="absolute -bottom-0.5 -right-0.5 bg-white rounded-full p-0.5 shadow-sm text-green-500">
              <CheckCircle2 size={14} fill="currentColor" className="text-white" />
            </div>
          </div>
          
          <div className="space-y-0.5">
            <h2 className="text-2xl font-black text-black tracking-tight leading-tight">
              {pendingApplication.businessName}
            </h2>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-400">
              <User size={12} className="text-gray-300" />
              <span>{pendingApplication.applicantName}</span>
              <span>•</span>
              <Label className="text-primary font-bold text-[10px]">{pendingApplication.status}</Label>
              <span>•</span>
              <Label className="text-[10px]">{pendingApplication.date}</Label>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Button 
            variant="outline" 
            className="flex-1 md:flex-none px-6 h-11 rounded-xl border-2 border-red-500/20 text-red-500 font-bold text-sm hover:bg-red-50 hover:border-red-500 transition-all"
          >
            Reject
          </Button>
          <Button 
            className="flex-1 md:flex-none px-6 h-11 rounded-xl bg-primary hover:bg-brand-maroon-dark text-white font-bold text-sm shadow-lg shadow-primary/20 transition-all whitespace-nowrap"
          >
            Approve & Generate ID
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
