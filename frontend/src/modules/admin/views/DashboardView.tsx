import React from 'react'
import { StatsCards } from '../components/StatsCards'
import { RevenueChart } from '../components/RevenueChart'
import { RecentOrdersTable } from '../components/RecentOrdersTable'
import { OrderStatusFunnel } from '../components/OrderStatusFunnel'
import { PendingApprovalCard } from '../components/PendingApprovalCard'

export function DashboardView() {
  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start">
      {/* Left: Main Content */}
      <div className="flex-grow flex flex-col min-w-0">
        <div className="mb-6">
           <p className="text-[10px] font-black uppercase text-red-700 tracking-widest mb-1">Overview</p>
           <h1 className="text-3xl font-black text-black">Dashboard</h1>
        </div>

        <StatsCards />

        <div className="flex flex-col xl:flex-row gap-6 mb-6">
          <RevenueChart />
        </div>

        <RecentOrdersTable />
      </div>

      {/* Right: Widgets Sidebar */}
      <div className="w-full lg:w-[360px] flex-shrink-0 space-y-6">
        <OrderStatusFunnel />
        <PendingApprovalCard />
      </div>
    </div>
  )
}
