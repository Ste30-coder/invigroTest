import React from 'react';
import { AdminPageHeader } from '@/modules/admin/components/AdminPageHeader';
import { CrmMetricCards } from '@/modules/admin/components/crm/CrmMetricCards';
import { LeadPipeline } from '@/modules/admin/components/crm/LeadPipeline';
import { RecentInquiriesTable } from '@/modules/admin/components/crm/RecentInquiriesTable';
import { Settings, Bell, HelpCircle } from 'lucide-react';

export default function CRMPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <AdminPageHeader 
        title="CRM Lead Management"
      />
      
      <CrmMetricCards />
      
      <LeadPipeline />
      
      <RecentInquiriesTable />
    </div>
  );
}
