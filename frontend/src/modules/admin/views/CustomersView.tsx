import React from 'react'
import { AdminPageHeader } from '../components/AdminPageHeader'
import { B2BApplicationsCard } from '../components/customers/B2BApplicationsCard'
import { InvoiceAlertsCard } from '../components/customers/InvoiceAlertsCard'
import { B2BAccountsTable } from '../components/customers/B2BAccountsTable'
import { QuickAdjustmentsCard } from '../components/customers/QuickAdjustmentsCard'
import { PartnerBannerCard } from '../components/customers/PartnerBannerCard'
import { FileText, Plus } from 'lucide-react'

export default function CustomersView() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6 pb-20">
      {/* Page Header */}
      <AdminPageHeader
        label="ATELIER PARTNERS"
        title="B2B Account Management"
        secondaryActions={[
          {
            label: "Export Ledger",
            icon: <FileText size={16} />,
          }
        ]}
        primaryAction={{
          label: "New Onboarding",
          icon: <Plus size={16} />,
        }}
      />

      {/* Top Section: Applications & Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5">
          <B2BApplicationsCard />
        </div>
        <div className="lg:col-span-7">
          <InvoiceAlertsCard />
        </div>
      </div>

      {/* Middle Section: Main Table */}
      <B2BAccountsTable />

      {/* Bottom Section: Adjustments & Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <QuickAdjustmentsCard />
        </div>
        <div className="lg:col-span-8">
          <PartnerBannerCard />
        </div>
      </div>
    </div>
  )
}
