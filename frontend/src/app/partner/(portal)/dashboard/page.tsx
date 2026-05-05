import React from 'react';
import { PartnerStats } from '@/modules/partner/components/dashboard/PartnerStats';
import { DailyScanActivity } from '@/modules/partner/components/dashboard/DailyScanActivity';
import { LiveQrCard } from '@/modules/partner/components/dashboard/LiveQrCard';
import { RecentCommissionsTable } from '@/modules/partner/components/dashboard/RecentCommissionsTable';
import { Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Partner Dashboard | Invigro',
  description: 'Manage your partner account, view analytics, and track earnings.',
};

export default function PartnerDashboardPage() {
  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-8">
        <div>
          <span className="text-brand-maroon-dark text-xs font-bold uppercase tracking-widest">Overview</span>
          <h2 className="text-3xl md:text-4xl font-black text-brand-maroon-dark mt-1">Welcome back, Atelier.</h2>
        </div>
        <Button variant="outline" className="bg-[#ECFDF5]/50 border-green-100 text-green-800 hover:bg-white hover:text-black font-bold h-10 px-4 rounded-xl">
          <Calendar size={16} className="mr-2" />
          Last 30 Days
        </Button>
      </div>

      <PartnerStats />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 h-full">
          <DailyScanActivity />
        </div>
        <div className="h-full">
          <LiveQrCard />
        </div>
      </div>

      <RecentCommissionsTable />

      <div className="flex justify-center gap-6 pt-12 border-t border-gray-200 mt-12 pb-8">
        <a href="#" className="text-xs font-bold text-gray-500 hover:text-brand-maroon-dark uppercase tracking-widest transition-colors">Terms of Service</a>
        <a href="#" className="text-xs font-bold text-gray-500 hover:text-brand-maroon-dark uppercase tracking-widest transition-colors">Privacy Policy</a>
        <a href="#" className="text-xs font-bold text-gray-500 hover:text-brand-maroon-dark uppercase tracking-widest transition-colors">Referral Guidelines</a>
      </div>
      <div className="text-center text-xs text-gray-400 font-medium pb-8">
        © 2023 Invigro Health. All rights reserved. Part of the Organic Atelier Network.
      </div>
    </div>
  );
}
