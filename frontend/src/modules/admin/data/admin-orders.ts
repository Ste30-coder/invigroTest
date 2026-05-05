export interface OrderItem {
  id: string;
  orderNumber: string;
  customer: {
    name: string;
    email: string;
  };
  channel: 'B2C' | 'B2B' | 'Referral';
  total: number;
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  status: 'Processing' | 'Awaiting PMT' | 'Shipped' | 'Cancelled';
  date: string;
}

export interface OrderMetrics {
  todaysRevenue: {
    value: string;
    change: string;
  };
  processingOrders: {
    count: number;
    priorityLabel: string;
  };
  newSubscriptions: {
    count: number;
    label: string;
  };
}

export const orderMetrics: OrderMetrics = {
  todaysRevenue: {
    value: '$12,482.00',
    change: '+12% from yesterday',
  },
  processingOrders: {
    count: 24,
    priorityLabel: '4 High-Value',
  },
  newSubscriptions: {
    count: 156,
    label: 'Record Month',
  },
};

export const ordersList: OrderItem[] = [
  {
    id: '1',
    orderNumber: '#INV-8829',
    customer: {
      name: 'Julian Casablanca',
      email: 'julian@example.com',
    },
    channel: 'B2C',
    total: 142.50,
    paymentStatus: 'Paid',
    status: 'Processing',
    date: 'Oct 24, 2023',
  },
  {
    id: '2',
    orderNumber: '#INV-8828',
    customer: {
      name: 'Elena Gilbert',
      email: 'elena.g@petco.biz',
    },
    channel: 'B2B',
    total: 2450.00,
    paymentStatus: 'Pending',
    status: 'Awaiting PMT',
    date: 'Oct 24, 2023',
  },
  {
    id: '3',
    orderNumber: '#INV-8827',
    customer: {
      name: 'Marcus Wright',
      email: 'm.wright@gmail.com',
    },
    channel: 'Referral',
    total: 89.20,
    paymentStatus: 'Paid',
    status: 'Shipped',
    date: 'Oct 23, 2023',
  },
  {
    id: '4',
    orderNumber: '#INV-8826',
    customer: {
      name: 'Sarah Adams',
      email: 'sadams@outlook.com',
    },
    channel: 'B2C',
    total: 312.00,
    paymentStatus: 'Failed',
    status: 'Cancelled',
    date: 'Oct 22, 2023',
  },
];

export const statusOptions = [
  'All Statuses',
  'Processing',
  'Awaiting PMT',
  'Shipped',
  'Cancelled',
];

export const dateRangeOptions = [
  'Last 30 Days',
  'Last 7 Days',
  'Last 3 Months',
  'Custom Range',
];

export const channelOptions = [
  { label: 'B2C', value: 'B2C' },
  { label: 'B2B', value: 'B2B' },
  { label: 'Referral', value: 'Referral' },
];

export const paymentMethodOptions = [
  'All Methods',
  'Credit Card',
  'PayPal',
  'Bank Transfer',
];
