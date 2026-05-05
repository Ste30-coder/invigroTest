import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Store } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { businessInformation } from '../../data/admin-partners'

export function BusinessInfoCard() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden h-full">
      <CardContent className="p-6 space-y-6">
        <div className="flex items-center gap-3 text-[#10B981]">
          <Store size={20} />
          <h3 className="text-lg font-bold text-black">Business Information</h3>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Legal Name</Label>
            <p className="font-bold text-black text-base">{businessInformation.legalName}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Category</Label>
            <div>
              <Badge className="bg-[#ECFDF5] text-[#10B981] hover:bg-[#D1FAE5] border-none font-bold px-4 py-1.5 rounded-full text-xs">
                {businessInformation.category}
              </Badge>
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Tax ID (EIN)</Label>
            <p className="font-bold text-black text-base">{businessInformation.taxId}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Location</Label>
            <p className="font-bold text-black text-base">{businessInformation.location}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
