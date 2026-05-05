import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ClipboardList, Plus } from 'lucide-react'

export function PendingApprovalCard() {
  return (
    <div className="relative">
      <Card className="bg-white p-6 rounded-2xl shadow-sm border-none">
        <CardHeader className="p-0 mb-6 flex flex-row items-center gap-3">
          <ClipboardList size={20} className="text-brand-tan" />
          <CardTitle className="text-lg font-bold text-black uppercase tracking-tight">Pending Approval</CardTitle>
        </CardHeader>

        <CardContent className="p-0 space-y-6">
          {/* B2B App */}
          <div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest block mb-1">B2B Application</span>
                <h4 className="font-bold text-xs text-black">PetCo Wholesale Group</h4>
                <p className="text-[9px] text-gray-400 font-medium">Requested by Marcus Vane</p>
              </div>
              <span className="px-1.5 py-0.5 bg-black text-white text-[8px] font-black uppercase tracking-tighter rounded">New</span>
            </div>
            <div className="flex gap-2">
              <Button className="flex-grow bg-primary text-white py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-brand-maroon-dark transition-colors">Approve</Button>
              <Button variant="outline" className="px-4 border-gray-100 text-gray-400 py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-gray-50">Details</Button>
            </div>
          </div>

          <div className="h-[1px] bg-gray-50"></div>

          {/* Partner App */}
          <div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest block mb-1">Partner Application</span>
                <h4 className="font-bold text-xs text-black">Happy Tails Veterinary</h4>
                <p className="text-[9px] text-gray-400 font-medium">Clinic partnership request</p>
              </div>
              <span className="px-1.5 py-0.5 bg-black text-white text-[8px] font-black uppercase tracking-tighter rounded">New</span>
            </div>
            <div className="flex gap-2">
              <Button className="flex-grow bg-[#6f0d2f] text-white py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-[#5a0b26] transition-colors">Approve</Button>
              <Button variant="outline" className="px-4 border-gray-100 text-gray-400 py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-gray-50">Details</Button>
            </div>
          </div>

          <div className="h-[1px] bg-gray-50"></div>
          {/* Return Request */}
          <div>
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[8px] font-black uppercase text-gray-400 tracking-widest block mb-1">Return Request</span>
                <h4 className="font-bold text-xs text-black">Happy Tails Veterinary</h4>
                <p className="text-[9px] text-gray-400 font-medium">Clinic partnership request</p>
              </div>
              <span className="px-1.5 py-0.5 bg-black text-white text-[8px] font-black uppercase tracking-tighter rounded">New</span>
            </div>
            <div className="flex gap-2">
              <Button className="flex-grow bg-[#6f0d2f] text-white py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-[#5a0b26] transition-colors">Approve</Button>
              <Button variant="outline" className="px-4 border-gray-100 text-gray-400 py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-gray-50">Details</Button>
            </div>
          </div>

          <div className="h-[1px] bg-gray-50"></div>

          {/* Payout Request */}
          <Card className="bg-brand-beige/50 p-4 rounded-xl border border-brand-tan/10 shadow-none">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-[8px] font-black uppercase text-brand-tan tracking-widest block mb-1">Payout Request</span>
                <h4 className="font-black text-lg text-black">$1,240.00 Payout</h4>
                <p className="text-[9px] text-gray-400 font-medium italic">Affiliate: Pawsome Influencers</p>
              </div>
              <span className="px-1.5 py-0.5 bg-red-100 text-red-600 text-[8px] font-black uppercase tracking-tighter rounded">Urgent</span>
            </div>
            <Button className="w-full bg-brand-tan text-white py-2 h-auto rounded-lg text-[10px] font-bold hover:bg-black transition-colors shadow-lg shadow-brand-tan/10">Verify & Send</Button>
          </Card>
        </CardContent>

        <Button variant="ghost" className="w-full mt-6 border-2 border-dashed border-gray-100 py-2 h-auto rounded-xl text-[9px] font-black uppercase tracking-widest text-gray-300 hover:text-gray-400 hover:border-gray-200 transition-all leading-none hover:bg-transparent">
          View Audit Log
        </Button>
      </Card>

      {/* Floating Action Button */}
      <Button
        size="icon"
        className="absolute -bottom-4 -right-4 w-12 h-12 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all outline-none border-4 border-white hover:bg-brand-maroon-dark"
      >
        <Plus size={24} />
      </Button>
    </div>
  )
}
