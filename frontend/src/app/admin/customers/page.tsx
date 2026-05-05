import React from 'react';
import { Metadata } from 'next';
import CustomersView from '@/modules/admin/views/CustomersView';

export const metadata: Metadata = {
  title: 'B2B Account Management | Admin',
  description: 'Manage B2B partners, applications, and credit limits.',
};

export default function AdminCustomersPage() {
  return <CustomersView />;
}
