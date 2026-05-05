import React from 'react'
import { AdminPageHeader } from '../components/AdminPageHeader'
import { PartnerReviewCard } from '../components/partners/PartnerReviewCard'
import { PartnerStatusCard } from '../components/partners/PartnerStatusCard'
import { BusinessInfoCard } from '../components/partners/BusinessInfoCard'
import { BankDetailsCard } from '../components/partners/BankDetailsCard'
import { SubmittedDocumentsCard } from '../components/partners/SubmittedDocumentsCard'
import { ApprovalChecklistCard } from '../components/partners/ApprovalChecklistCard'
import { RejectionReasonCard } from '../components/partners/RejectionReasonCard'

export default function PartnersView() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-5 pb-10">
      {/* Page Header */}
      <AdminPageHeader
        label="INTERNAL REVIEW"
        title="Pending Applications"
        subtitle="Review and authorize new partner registrations. Approved partners will receive an automated onboarding kit including their unique INV ID and branded QR assets."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* Left Column (8 units) */}
        <div className="xl:col-span-8 space-y-5">
          <PartnerReviewCard />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <BusinessInfoCard />
            <BankDetailsCard />
          </div>

          <SubmittedDocumentsCard />

          <RejectionReasonCard />
        </div>

        {/* Right Column (4 units) */}
        <div className="xl:col-span-4 space-y-6">
          <PartnerStatusCard />
          <ApprovalChecklistCard />
        </div>
      </div>
    </div>
  )
}
