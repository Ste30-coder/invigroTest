import React from 'react';
import { BannerAssetsManager } from '@/modules/admin/components/content/BannerAssetsManager';
import { BlogManagerTable } from '@/modules/admin/components/content/BlogManagerTable';
import { StoreLocatorManager } from '@/modules/admin/components/content/StoreLocatorManager';

export default function ContentPage() {
  return (
    <div className="max-w-[1600px] mx-auto flex flex-col min-h-[calc(100vh-120px)] space-y-6">
      <BannerAssetsManager />
      
      <BlogManagerTable />
      
      <StoreLocatorManager />
    </div>
  );
}
