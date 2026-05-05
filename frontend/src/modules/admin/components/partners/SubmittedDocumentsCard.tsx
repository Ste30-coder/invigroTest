import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { FileText, FileImage, ShieldCheck, FileIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { submittedDocuments } from '../../data/admin-partners'

export function SubmittedDocumentsCard() {
  return (
    <Card className="border-none shadow-sm bg-gray-50/50 rounded-2xl overflow-hidden">
      <CardContent className="p-6 space-y-6">
        <div className="flex items-center gap-3 text-primary">
          <FileText size={20} />
          <h3 className="text-lg font-bold text-black">Submitted Documentation</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {submittedDocuments.map((doc) => (
            <div 
              key={doc.id} 
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3 group cursor-pointer hover:border-primary/20 hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                {doc.type === 'pdf' && <FileText size={20} />}
                {doc.type === 'image' && <FileImage size={20} />}
                {doc.type === 'id' && <ShieldCheck size={20} />}
              </div>
              
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm text-black truncate">{doc.name}</span>
                <Label className="text-[9px] font-black text-gray-400 uppercase tracking-widest mt-0.5">
                  {doc.meta}
                </Label>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
