'use client';

import React, { useState } from 'react';
import { GeneralConfigurationCard } from '@/modules/admin/components/settings/GeneralConfigurationCard';
import { ShippingThresholdsCard } from '@/modules/admin/components/settings/ShippingThresholdsCard';
import { GSTComplianceCard } from '@/modules/admin/components/settings/GSTComplianceCard';
import { PartnerCommissionsCard } from '@/modules/admin/components/settings/PartnerCommissionsCard';
import { NotificationTriggersTable } from '@/modules/admin/components/settings/NotificationTriggersTable';
import { Button } from '@/components/ui/button';
import { Settings2, Truck, FileText, Star, BellRing } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('general');

  const menuItems = [
    { id: 'general', label: 'General', icon: Settings2 },
    { id: 'shipping', label: 'Shipping Rules', icon: Truck },
    { id: 'gst', label: 'GST & Taxes', icon: FileText },
    { id: 'commissions', label: 'Commissions', icon: Star },
    { id: 'notifications', label: 'Notifications', icon: BellRing },
  ];

  return (
    <div className="max-w-[1600px] mx-auto flex flex-col min-h-[calc(100vh-120px)] space-y-6">
      <div className="mb-2">
        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-1">
          Admin <span className="mx-1">&gt;</span> Settings
        </span>
        <h1 className="text-xl md:text-2xl font-black text-brand-maroon-dark tracking-tight leading-none mb-1">
          Panel Settings
        </h1>
        <p className="text-gray-500 font-medium text-xs max-w-xl">
          Manage your atelier's core configurations, from global tax rates to partner commission hierarchies.
        </p>
      </div>
      
      <div className="flex flex-col lg:flex-row gap-4 lg:items-start flex-1">
        {/* Left Sidebar Menu */}
        <div className="w-full lg:w-56 shrink-0 flex flex-col gap-2 sticky top-24">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all text-left",
                activeTab === item.id 
                  ? "bg-brand-maroon-dark text-white shadow-lg shadow-brand-maroon-dark/10" 
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100"
              )}
            >
              <item.icon size={16} />
              {item.label}
              {activeTab === item.id && (
                <div className="ml-auto">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Right Content Area */}
        <div className="flex-1 w-full max-w-[1000px] space-y-6">
          <GeneralConfigurationCard />
          <ShippingThresholdsCard />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <GSTComplianceCard />
            <PartnerCommissionsCard />
          </div>

          <NotificationTriggersTable />

          <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-6 pb-10">
            <Button variant="outline" className="bg-white border-gray-200 text-primary hover:bg-gray-50 font-bold px-6 py-3 h-10 rounded-xl shadow-sm flex items-center gap-2 text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              Audit Log
            </Button>
            <Button className="bg-brand-maroon-dark hover:bg-black text-white font-bold px-6 py-3 h-10 rounded-xl shadow-lg shadow-brand-maroon-dark/10 flex items-center gap-2 transition-all text-xs">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
