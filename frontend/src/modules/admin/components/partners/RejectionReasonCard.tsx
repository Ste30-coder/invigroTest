'use client'

import React, { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export function RejectionReasonCard() {
  const [reason, setReason] = useState('')

  return (
    <Card className="border-none shadow-sm bg-[#FAF3EA] border border-orange-100 rounded-2xl overflow-hidden">
      <CardContent className="p-6 space-y-4">
        <Label className="text-xs font-black text-red-600 uppercase tracking-widest">
          Rejection Reason (Sent to Applicant)
        </Label>

        <div className="space-y-4">
          <Textarea 
            placeholder="Specify why the application was rejected... e.g., Missing valid Business License."
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="min-h-[100px] bg-white border-transparent rounded-xl p-4 text-sm font-medium focus-visible:ring-4 focus-visible:ring-primary/5 transition-all outline-none resize-none shadow-inner"
          />
          
          <div className="flex justify-end">
            <Button 
              className="bg-red-700 hover:bg-red-800 text-white px-6 h-11 rounded-xl font-black text-sm shadow-xl shadow-red-900/10 transition-all"
              onClick={() => console.log('Rejected with reason:', reason)}
            >
              Confirm Rejection
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
