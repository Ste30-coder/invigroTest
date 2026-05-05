import React from 'react';
import { PartnerSidebar } from '@/modules/partner/components/PartnerSidebar';
import { PartnerHeader } from '@/modules/partner/components/PartnerHeader';

export default function PartnerPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <PartnerSidebar />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <PartnerHeader />
        <main className="flex-1 p-4 md:p-8 pb-20">
          {children}
        </main>
      </div>
    </div>
  );
}
