'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { approvalChecklist } from '../../data/admin-partners'

export function ApprovalChecklistCard() {
  return (
    <Card className="border-none shadow-sm bg-gray-50/50 rounded-2xl overflow-hidden">
      <CardContent className="p-6 space-y-6">
        <h3 className="text-lg font-bold text-black border-l-4 border-red-800 pl-4">Approval Checklist</h3>

        <div className="space-y-3">
          {approvalChecklist.map((item) => (
            <div key={item.id} className="flex items-center space-x-3 group cursor-pointer">
              <Checkbox 
                id={`check-${item.id}`} 
                defaultChecked={item.checked}
                className="w-5 h-5 rounded-md border-gray-300 data-[state=checked]:bg-red-800 data-[state=checked]:border-red-800"
              />
              <Label 
                htmlFor={`check-${item.id}`}
                className="text-sm font-bold text-gray-600 group-hover:text-black cursor-pointer select-none"
              >
                {item.label}
              </Label>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
