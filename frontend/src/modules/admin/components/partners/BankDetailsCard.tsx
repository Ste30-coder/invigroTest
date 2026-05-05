import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Landmark } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { bankDetails } from '../../data/admin-partners'

export function BankDetailsCard() {
  return (
    <Card className="border-none shadow-sm bg-white rounded-2xl overflow-hidden h-full border-l-4 border-primary">
      <CardContent className="p-6 space-y-6">
        <div className="flex items-center gap-3 text-primary">
          <Landmark size={20} />
          <h3 className="text-lg font-bold text-black">Bank Details</h3>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bank Name</Label>
            <p className="font-bold text-black text-base">{bankDetails.bankName}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account Holder</Label>
            <p className="font-bold text-black text-base">{bankDetails.accountHolder}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Routing Number</Label>
            <p className="font-bold text-black text-base font-mono tracking-widest">{bankDetails.routingNumber}</p>
          </div>

          <div className="space-y-1">
            <Label className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Account Number</Label>
            <p className="font-bold text-black text-base font-mono tracking-widest">{bankDetails.accountNumber}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
