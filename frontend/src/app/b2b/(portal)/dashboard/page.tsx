import React from 'react';
import { B2BDashboardHero } from '@/modules/b2b/components/dashboard/B2BDashboardHero';
import { RestockActivityTable } from '@/modules/b2b/components/dashboard/RestockActivityTable';

export const metadata = {
  title: 'Dashboard | Wholesale Portal',
  description: 'Manage your B2B account.',
};

export default function B2BDashboardPage() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <B2BDashboardHero />
      <RestockActivityTable />
    </div>
  );
}
