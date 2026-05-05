import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Store, Globe, Building2, FileText, ChevronRight } from 'lucide-react'
import { b2bApplications } from '../../data/admin-customers'

const iconMap: Record<string, any> = {
  store: Store,
  globe: Globe,
  building: Building2,
}

export function B2BApplicationsCard() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-[2rem] overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between px-8 pt-8 pb-4">
        <CardTitle className="text-xl font-bold text-black">B2B Applications</CardTitle>
        <Badge className="bg-brand-yellow hover:bg-brand-yellow-dark text-black font-bold px-3 py-1 rounded-full text-[10px]">
          3 NEW
        </Badge>
      </CardHeader>
      <CardContent className="px-8 pb-8 space-y-4">
        <div className="space-y-3">
          {b2bApplications.map((app) => {
            const Icon = iconMap[app.icon] || Building2
            return (
              <div 
                key={app.id} 
                className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-50 transition-colors group cursor-pointer border border-transparent hover:border-gray-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-black">{app.businessName}</h4>
                    <p className="text-xs text-gray-400 font-medium">Submitted {app.submittedAt}</p>
                  </div>
                </div>
                <div className="text-primary hover:text-brand-maroon-dark transition-colors">
                  <FileText size={18} />
                </div>
              </div>
            )
          })}
        </div>
        
        <Button 
          variant="ghost" 
          className="w-full mt-2 font-bold text-primary hover:text-brand-maroon-dark hover:bg-primary/5 rounded-xl py-6 h-auto"
        >
          View all applications
        </Button>
      </CardContent>
    </Card>
  )
}
