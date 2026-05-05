import React from 'react';
import { AdminPageHeader } from '@/modules/admin/components/AdminPageHeader';
import { RevenueMetricCards } from '@/modules/admin/components/reports/RevenueMetricCards';
import { RevenueBreakdownCard } from '@/modules/admin/components/reports/RevenueBreakdownCard';
import { GeoDistributionCard } from '@/modules/admin/components/reports/GeoDistributionCard';
import { FinanceSettlementTable } from '@/modules/admin/components/reports/FinanceSettlementTable';

export default function ReportsPage() {
  return (
    <div className="max-w-[1600px] mx-auto flex flex-col min-h-[calc(100vh-120px)] space-y-6">
      <AdminPageHeader 
        title="Sales & Revenue"
        subtitle="Detailed financial performance and distribution audit"
        primaryAction={{ label: "Full Report" }}
        secondaryActions={[{ label: "Export CSV" }]}
      />
      
      <div className="flex-1 space-y-6">
        <RevenueMetricCards />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RevenueBreakdownCard />
          </div>
          <div className="lg:col-span-1">
            <GeoDistributionCard />
          </div>
        </div>

        <FinanceSettlementTable />
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest pb-6">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          DATABASE SYNC: 100% OPTIMIZED
        </div>
        <div className="text-right">
          © 2024 Invigro Pet Food Atelier • Financial Dashboard v4.2.1
        </div>
      </div>
    </div>
  );
}
