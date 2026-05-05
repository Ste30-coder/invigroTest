import React from 'react';
import { AdminMetricCard } from '../AdminMetricCard';
import { Package, CheckCircle2, AlertTriangle, TrendingUp } from 'lucide-react';
import { productStats } from '../../data/admin-products';

export function InventoryStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <AdminMetricCard
        title="Total Products"
        value={productStats.totalProducts.value}
        badge={{
          label: productStats.totalProducts.change,
          variant: 'success',
        }}
        icon={Package}
      />
      <AdminMetricCard
        title="In Stock Items"
        value={productStats.inStockItems.value}
        badge={{
          label: productStats.inStockItems.label,
          variant: 'warning',
        }}
        icon={TrendingUp}
      />
      <AdminMetricCard
        title="Low Stock Alerts"
        value={productStats.lowStockAlerts.value}
        badge={{
          label: productStats.lowStockAlerts.label,
          variant: 'danger',
        }}
        icon={AlertTriangle}
      />
      <AdminMetricCard
        title="Revenue Performance"
        value={productStats.revenuePerformance.value}
        description={productStats.revenuePerformance.label}
        variant="primary"
      />
    </div>
  );
}
