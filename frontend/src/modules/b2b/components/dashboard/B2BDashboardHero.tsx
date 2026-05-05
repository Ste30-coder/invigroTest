import React from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { dashboardStats } from '@/modules/b2b/data/b2b-dashboard';
import { ShoppingCart, Download, ShieldCheck, Building2, TrendingUp, CreditCard, Landmark, LineChart, FileText, FileBarChart } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export function B2BDashboardHero() {
  return (
    <div className="flex flex-col gap-6 mb-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <Card className="lg:w-2/3 p-8 md:p-10 border-none shadow-sm rounded-2xl bg-brand-maroon-dark text-white relative overflow-hidden flex flex-col justify-between">
          <div>
            <Badge variant="outline" className="bg-white/10 text-white border-none font-bold mb-6 hover:bg-white/20">
              <ShieldCheck size={14} className="mr-2" /> Verified Buyer
            </Badge>
            <h2 className="text-3xl md:text-5xl font-black leading-tight tracking-tight mb-4">
              Welcome back, Invigro<br />Corporate
            </h2>
            <p className="text-white/80 font-medium max-w-lg mb-8 leading-relaxed">
              Your portal is up to date with the latest logistics and wholesale price lists as of today.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-brand-maroon hover:bg-black text-white px-6 py-6 rounded-xl font-bold transition-all shadow-xl">
              <ShoppingCart size={18} className="mr-2" /> New Order
            </Button>
            <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 px-6 py-6 rounded-xl font-bold transition-all">
              <Download size={18} className="mr-2" /> Download Price List
            </Button>
          </div>
        </Card>

        <div className="lg:w-1/3 flex flex-col gap-6">
          <Card className="p-6 border-none shadow-sm rounded-2xl bg-[#F0EEE5]/80 flex-1">
            <div className="flex items-center gap-2 mb-6">
              <Building2 size={16} className="text-brand-maroon-dark" />
              <h3 className="text-sm font-bold text-brand-maroon-dark">Dedicated Manager</h3>
            </div>
            <div className="flex items-center gap-4">
              <Avatar className="w-12 h-12 border-2 border-white shadow-sm">
                <AvatarImage src="/images/home/testimonial_user_courtney_1776403299233.png" alt="Manager" className="object-cover" />
                <AvatarFallback className="bg-gray-200">SM</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-bold text-black">{dashboardStats.accountManager.name}</p>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-0.5">{dashboardStats.accountManager.role}</p>
              </div>
            </div>
          </Card>
          
          <Card className="p-6 border-none shadow-sm rounded-2xl bg-[#ECFDF5]/50 flex-1 flex flex-col justify-center">
            <p className="text-[10px] font-bold text-green-800 uppercase tracking-widest mb-1">Next Scheduled Delivery</p>
            <h4 className="text-lg font-black text-black">{dashboardStats.nextDelivery}</h4>
            <p className="text-xs text-gray-500 font-medium mt-1">{dashboardStats.deliveryHub}</p>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-8 border-none shadow-sm rounded-2xl bg-white relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-8 right-8 text-green-600">
            <TrendingUp size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 mb-2">Current Month Orders</p>
          <h3 className="text-3xl font-black text-black mb-4">{dashboardStats.currentMonthOrders}</h3>
          <p className="text-[10px] font-bold text-green-600 flex items-center gap-1">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>
            12.5% <span className="text-gray-400 font-medium ml-1">vs last month</span>
          </p>
        </Card>
        <Card className="p-8 border-none shadow-sm rounded-2xl bg-white relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-8 right-8 text-[#C28C2E]">
            <CreditCard size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 mb-2">Total Outstanding</p>
          <h3 className="text-3xl font-black text-black mb-4">{dashboardStats.totalOutstanding}</h3>
          <p className="text-[10px] font-bold text-red-500">3 Invoices past due (14 days)</p>
        </Card>
        <Card className="p-8 border-none shadow-sm rounded-2xl bg-white relative overflow-hidden group hover:shadow-md transition-all">
          <div className="absolute top-8 right-8 text-green-700">
            <Landmark size={24} />
          </div>
          <p className="text-xs font-medium text-gray-500 mb-2">Available Credit</p>
          <h3 className="text-3xl font-black text-black mb-4">{dashboardStats.availableCredit}</h3>
          <div className="w-full bg-gray-100 rounded-full h-1.5 mb-2 overflow-hidden flex">
            <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '70%' }}></div>
            <div className="bg-transparent h-1.5" style={{ width: '30%' }}></div>
          </div>
          <p className="text-[9px] font-bold text-gray-400 text-right uppercase tracking-widest">Limit: {dashboardStats.creditLimit}</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <Card className="p-6 border-none shadow-sm rounded-2xl bg-[#ECFDF5]/50 flex items-center gap-4 cursor-pointer hover:bg-[#ECFDF5] transition-colors">
          <div className="text-green-700"><LineChart size={24} /></div>
          <div>
            <h4 className="text-sm font-bold text-black">Inventory Forecast</h4>
            <p className="text-xs text-gray-600 font-medium mt-1 leading-relaxed">AI-driven insights suggest restocking 'Feline Vitality' within 4 days to avoid stockouts.</p>
          </div>
        </Card>
        <Card className="p-6 border-none shadow-sm rounded-2xl bg-[#F0EEE5]/50 flex items-center gap-4 cursor-pointer hover:bg-[#F0EEE5] transition-colors">
          <div className="text-[#C28C2E]"><FileText size={24} /></div>
          <div>
            <h4 className="text-sm font-bold text-black">Compliance Docs</h4>
            <p className="text-xs text-gray-500 font-medium mt-1">2 new certifications available</p>
          </div>
        </Card>
        <Card className="p-6 border-none shadow-sm rounded-2xl bg-[#F0EEE5]/50 flex items-center gap-4 cursor-pointer hover:bg-[#F0EEE5] transition-colors">
          <div className="text-brand-maroon-dark"><FileBarChart size={24} /></div>
          <div>
            <h4 className="text-sm font-bold text-black">Tax Statements</h4>
            <p className="text-xs text-gray-500 font-medium mt-1">Q3 Report generated</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
