import React from 'react';
import { AdminPageHeader } from '@/modules/admin/components/AdminPageHeader';
import { InventoryStats } from '@/modules/admin/components/products/InventoryStats';
import { InventoryFilters } from '@/modules/admin/components/products/InventoryFilters';
import { InventoryTable } from '@/modules/admin/components/products/InventoryTable';
import { InventoryPagination } from '@/modules/admin/components/products/InventoryPagination';

export default function AdminProductsPage() {
  return (
    <div className="max-w-[1600px] mx-auto space-y-6">
      <AdminPageHeader
        label="Product Atelier"
        title="Inventory Management"
        primaryAction={{
          label: "Add New Product",
        }}
      />

      <InventoryStats />
      
      <InventoryFilters />
      
      <InventoryTable />
      
      <InventoryPagination />
    </div>
  );
}
