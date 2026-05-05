import React from 'react';
import { B2BSidebar } from '@/modules/b2b/components/B2BSidebar';
import { B2BHeader } from '@/modules/b2b/components/B2BHeader';
import { B2BFooter } from '@/modules/b2b/components/B2BFooter';

export default function B2BPortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F0EEE5]/30">
      <B2BSidebar />
      <div className="lg:pl-64 flex flex-col min-h-screen">
        <B2BHeader />
        <main className="flex-1 p-4 md:p-8 pb-12">
          {children}
        </main>
        <B2BFooter />
      </div>
    </div>
  );
}
