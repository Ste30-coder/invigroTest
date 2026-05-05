import React from 'react';
import { Metadata } from 'next';
import PartnersView from '@/modules/admin/views/PartnersView';

export const metadata: Metadata = {
  title: 'Partner Review | Admin',
  description: 'Authorize and manage new partner registrations.',
};

export default function AdminPartnersPage() {
  return <PartnersView />;
}
