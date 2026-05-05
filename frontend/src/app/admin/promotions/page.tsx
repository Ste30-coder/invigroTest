import React from 'react';
import { AdminPageHeader } from '@/modules/admin/components/AdminPageHeader';
import { LogicControlsCard } from '@/modules/admin/components/promotions/LogicControlsCard';
import { FlashSaleCard } from '@/modules/admin/components/promotions/FlashSaleCard';
import { CouponsTable } from '@/modules/admin/components/promotions/CouponsTable';
import { LoyaltyLogicSection } from '@/modules/admin/components/promotions/LoyaltyLogicSection';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function PromotionsPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <AdminPageHeader 
        title="Coupons & Flash Sales"
        subtitle="Manage seasonal campaigns and discount architectures."
        primaryAction={{ label: "Create Coupon" }}
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-1 flex flex-col gap-4">
          <LogicControlsCard />
          <FlashSaleCard />
        </div>
        
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex-1">
             <CouponsTable />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-orange-50 p-4 rounded-xl border-none shadow-sm flex flex-col justify-center min-h-[100px]">
              <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest block mb-1">Coupon Efficiency</span>
              <h3 className="text-xl font-black text-primary tracking-tight mb-1">84.2%</h3>
              <p className="text-[9px] text-gray-500 font-medium">
                Redemption rate increased by <span className="font-bold text-red-600">12%</span> this month.
              </p>
            </Card>

            <Card className="bg-brand-maroon-dark text-white p-4 rounded-xl border-none shadow-xl relative overflow-hidden min-h-[100px] flex flex-col justify-center">
              <div className="absolute right-0 top-0 opacity-10">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"></rect><circle cx="12" cy="12" r="2"></circle><path d="M6 12h.01M18 12h.01"></path></svg>
              </div>
              <div className="relative z-10">
                <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest block mb-1">Marketing Spend</span>
                <h3 className="text-xl font-black mb-2">$12,450.00</h3>
                <div className="space-y-1">
                  <Progress value={75} className="h-1 bg-white/20" />
                  <p className="text-[7px] text-white/60 font-bold uppercase tracking-wider">75% of quarterly promotion budget used</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <LoyaltyLogicSection />
    </div>
  );
}
