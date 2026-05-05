import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { AlertCircle, Send } from 'lucide-react'
import { invoiceAlerts } from '../../data/admin-customers'

export function InvoiceAlertsCard() {
  return (
    <Card className="border-none shadow-sm bg-[#FFF8F8] rounded-[2rem] overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-[#FFEAEA] rounded-full -mr-16 -mt-16 opacity-50"></div>
      
      <CardHeader className="flex flex-row items-center gap-3 px-8 pt-8 pb-6 relative z-10">
        <div className="p-2 bg-red-100 text-red-600 rounded-lg">
          <AlertCircle size={20} />
        </div>
        <CardTitle className="text-xl font-bold text-black">Outstanding Invoice Alerts</CardTitle>
      </CardHeader>
      
      <CardContent className="px-8 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {invoiceAlerts.map((alert) => (
            <div 
              key={alert.id} 
              className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-red-50 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">
                      OVERDUE: {alert.daysOverdue} DAYS
                    </span>
                    <h4 className="font-black text-lg text-black mt-1 leading-tight">{alert.businessName}</h4>
                  </div>
                  <span className="text-xl font-black text-primary">{alert.amount}</span>
                </div>
                
                <Button 
                  className="w-full bg-primary hover:bg-brand-maroon-dark text-white rounded-xl py-6 h-auto font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-primary/10"
                >
                  <Send size={14} />
                  Send Reminder
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
