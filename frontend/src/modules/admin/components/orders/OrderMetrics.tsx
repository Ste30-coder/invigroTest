import React from 'react';
import { AdminMetricCard } from '../AdminMetricCard';
import { orderMetrics } from '../../data/admin-orders';
import { ShoppingCart, RefreshCw, Star } from 'lucide-react';

export function OrderMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <AdminMetricCard
        title="Today's Revenue"
        value={orderMetrics.todaysRevenue.value}
        badge={{
          label: orderMetrics.todaysRevenue.change,
          variant: 'success',
        }}
        variant="primary"
        icon={ShoppingCart}
      />
      <AdminMetricCard
        title="Processing Orders"
        value={orderMetrics.processingOrders.count.toString()}
        badge={{
          label: `Priority: ${orderMetrics.processingOrders.priorityLabel}`,
          variant: 'warning',
        }}
        icon={RefreshCw}
      />
      <AdminMetricCard
        title="New Subscriptions"
        value={orderMetrics.newSubscriptions.count.toString()}
        badge={{
          label: orderMetrics.newSubscriptions.label,
          variant: 'info',
        }}
        icon={Star}
      />
    </div>
  );
}
