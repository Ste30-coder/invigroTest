import React from 'react';
import Link from 'next/link';
import { CatalogFilters } from '@/modules/b2b/components/catalog/CatalogFilters';
import { WholesaleProductCard } from '@/modules/b2b/components/catalog/WholesaleProductCard';
import { b2bCatalog } from '@/modules/b2b/data/b2b-catalog';

export const metadata = {
  title: 'Bulk Product Catalog | Wholesale Portal',
  description: 'Access tiered wholesale pricing on organic pet nutrition.',
};

export default function B2BInventoryPage() {
  return (
    <div className="max-w-[1400px] mx-auto">
      <div className="mb-8">
        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-4">
          <Link href="/b2b/dashboard" className="hover:text-black transition-colors">Catalog</Link>
          <span className="mx-2">&gt;</span>
          <span className="text-brand-maroon-dark">Premium Pet Food</span>
        </p>
        <h1 className="text-4xl md:text-5xl font-black text-brand-maroon-dark tracking-tight mb-2">Bulk Product Catalog</h1>
        <p className="text-gray-600 font-medium max-w-2xl leading-relaxed text-sm">
          Access tiered wholesale pricing on our laboratory-grade organic pet nutrition lines. Select your life-stage and diet type to filter the current batch availability.
        </p>
      </div>

      <CatalogFilters />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {b2bCatalog.map((product) => (
          <WholesaleProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
