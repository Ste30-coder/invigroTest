import React from 'react';
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Checkbox } from '@/components/ui/checkbox';
import { inventoryProducts } from '../../data/admin-products';
import { InventoryRow } from './InventoryRow';

export function InventoryTable() {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 mb-6">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-gray-100">
            <TableHead className="w-[40px] py-3">
              <Checkbox className="rounded-md border-gray-300 scale-90" />
            </TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Product</TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Category</TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Variants</TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Stock</TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Price</TableHead>
            <TableHead className="py-3 font-black text-[9px] uppercase tracking-widest text-gray-400">Status</TableHead>
            <TableHead className="py-3 text-right font-black text-[9px] uppercase tracking-widest text-gray-400">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {inventoryProducts.map((product) => (
            <InventoryRow key={product.id} product={product} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
