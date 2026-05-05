import React from 'react';
import { Card } from '@/components/ui/card';
import { dashboardMetrics } from '@/modules/partner/data/partner-dashboard';
import { QrCode, Users, ShoppingCart, Banknote, Wallet } from 'lucide-react';

export function PartnerStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-8">
      <Card className="p-6 border-none shadow-sm rounded-2xl bg-white hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
            <QrCode size={18} />
          </div>
          <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">{dashboardMetrics.totalScans.trend}</span>
        </div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total QR Scans</p>
        <p className="text-2xl md:text-3xl font-black">{dashboardMetrics.totalScans.value}</p>
      </Card>

      <Card className="p-6 border-none shadow-sm rounded-2xl bg-white hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <Users size={18} />
          </div>
          <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full">{dashboardMetrics.uniqueVisitors.trend}</span>
        </div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Unique Visitors</p>
        <p className="text-2xl md:text-3xl font-black">{dashboardMetrics.uniqueVisitors.value}</p>
      </Card>

      <Card className="p-6 border-none shadow-sm rounded-2xl bg-white hover:shadow-md transition-all">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
            <ShoppingCart size={18} />
          </div>
          <span className="text-[10px] font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-full">{dashboardMetrics.ordersGenerated.badge}</span>
        </div>
        <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Orders Generated</p>
        <p className="text-2xl md:text-3xl font-black">{dashboardMetrics.ordersGenerated.value}</p>
      </Card>

      <Card className="p-6 border-none shadow-xl rounded-2xl bg-brand-maroon-dark text-white hover:-translate-y-1 transition-all">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
            <Banknote size={18} />
          </div>
        </div>
        <p className="text-xs font-bold text-white/70 uppercase tracking-widest mb-1">Total Earnings</p>
        <p className="text-2xl md:text-3xl font-black">{dashboardMetrics.totalEarnings.value}</p>
      </Card>

      <Card className="p-6 border-none shadow-xl rounded-2xl bg-brand-maroon text-white hover:-translate-y-1 transition-all">
        <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
            <Wallet size={18} />
          </div>
        </div>
        <p className="text-xs font-bold text-white/70 uppercase tracking-widest mb-1">Pending Payout</p>
        <p className="text-2xl md:text-3xl font-black">{dashboardMetrics.pendingPayout.value}</p>
      </Card>
    </div>
  );
}
