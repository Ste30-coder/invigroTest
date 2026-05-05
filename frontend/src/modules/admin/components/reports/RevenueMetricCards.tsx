import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { reportMetrics } from '../../data/admin-reports';
import { Banknote, ShoppingBag, ClipboardList } from 'lucide-react';

export function RevenueMetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-red-50 text-brand-maroon-dark p-2.5 rounded-lg">
            <Banknote size={18} />
          </div>
          <Badge className="bg-green-50 text-green-600 hover:bg-green-50 border-none font-bold text-[9px] px-2 py-0">
            {reportMetrics.totalRevenue.trend}
          </Badge>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            Total Revenue
          </span>
          <h3 className="text-2xl font-black text-primary tracking-tight">
            {reportMetrics.totalRevenue.value}
          </h3>
        </div>
      </Card>

      <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-red-50 text-brand-maroon-dark p-2.5 rounded-lg">
            <ShoppingBag size={18} />
          </div>
          <Badge className="bg-green-50 text-green-600 hover:bg-green-50 border-none font-bold text-[9px] px-2 py-0">
            {reportMetrics.avgOrderValue.trend}
          </Badge>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            Avg Order Value
          </span>
          <h3 className="text-2xl font-black text-primary tracking-tight">
            {reportMetrics.avgOrderValue.value}
          </h3>
        </div>
      </Card>

      <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-red-50 text-brand-maroon-dark p-2.5 rounded-lg">
            <ClipboardList size={18} />
          </div>
          <Badge className="bg-red-50 text-red-600 hover:bg-red-50 border-none font-bold text-[9px] px-2 py-0">
            {reportMetrics.totalOrders.trend}
          </Badge>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            Total Orders
          </span>
          <h3 className="text-2xl font-black text-primary tracking-tight">
            {reportMetrics.totalOrders.value}
          </h3>
        </div>
      </Card>
    </div>
  );
}
