import React from 'react';
import { AdminPageHeader } from '@/modules/admin/components/AdminPageHeader';
import { OrderFilters } from '@/modules/admin/components/orders/OrderFilters';
import { OrdersTable } from '@/modules/admin/components/orders/OrdersTable';
import { OrderMetrics } from '@/modules/admin/components/orders/OrderMetrics';
import { Download, Printer } from 'lucide-react';

export default function AdminOrdersPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <AdminPageHeader
        title="Order Management"
        subtitle="Oversee and process all customer transactions across your atelier's channels."
        secondaryActions={[
          {
            label: "Export to CSV",
            icon: <Download size={16} />,
          },
          {
            label: "Print Packing Slips",
            icon: <Printer size={16} />,
          }
        ]}
      />

      <OrderFilters />
      
      <OrdersTable />
      
      <OrderMetrics />
    </div>
  );
}
