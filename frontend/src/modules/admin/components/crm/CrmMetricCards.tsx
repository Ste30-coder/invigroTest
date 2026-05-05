import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Users, QrCode, TrendingUp } from 'lucide-react';
import { crmMetrics } from '../../data/admin-crm';

export function CrmMetricCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {/* Total Leads */}
      <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-green-100 text-green-600 p-2.5 rounded-lg">
            <Users size={18} />
          </div>
          <Badge className="bg-green-100 text-green-600 hover:bg-green-100 border-none font-bold text-[9px] px-2 py-0">
            {crmMetrics.totalLeads.trend}
          </Badge>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            Total Leads
          </span>
          <h3 className="text-2xl font-black text-primary tracking-tight mb-1">
            {crmMetrics.totalLeads.value}
          </h3>
          <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider">
            {crmMetrics.totalLeads.subtitle}
          </p>
        </div>
      </Card>

      {/* New Today */}
      <Card className="bg-brand-maroon-dark text-white p-5 rounded-2xl border-none shadow-2xl relative overflow-hidden group">
        {/* Decorative pattern */}
        <div className="absolute top-0 right-0 p-4 opacity-10">
           <div className="w-20 h-20 border-4 border-white rounded-full translate-x-10 -translate-y-10" />
        </div>
        <div className="relative z-10 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-white/20 text-white p-2.5 rounded-lg backdrop-blur-sm">
              <QrCode size={18} />
            </div>
            <Badge className="bg-white/20 text-white hover:bg-white/20 border-none font-bold text-[9px] px-2 py-0">
              {crmMetrics.newToday.badge}
            </Badge>
          </div>
          <div>
            <span className="text-[10px] font-bold text-white/60 uppercase tracking-widest block mb-1">
              New Today
            </span>
            <h3 className="text-2xl font-black text-white tracking-tight mb-1">
              {crmMetrics.newToday.value}
            </h3>
            <p className="text-[9px] text-white/60 font-bold uppercase tracking-wider">
              {crmMetrics.newToday.subtitle}
            </p>
          </div>
        </div>
      </Card>

      {/* Conversion Rate */}
      <Card className="bg-white p-5 rounded-2xl border-none shadow-sm flex flex-col justify-between">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-orange-100 text-orange-600 p-2.5 rounded-lg">
            <TrendingUp size={18} />
          </div>
          <span className="text-[9px] font-bold text-orange-600">
            {crmMetrics.conversionRate.target}
          </span>
        </div>
        <div>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-1">
            Conversion Rate
          </span>
          <h3 className="text-2xl font-black text-primary tracking-tight mb-3">
            {crmMetrics.conversionRate.value}
          </h3>
          <div className="space-y-1 relative pt-1">
            <Progress value={crmMetrics.conversionRate.progress} className="h-1.5 bg-gray-100" />
          </div>
        </div>
      </Card>
    </div>
  );
}
