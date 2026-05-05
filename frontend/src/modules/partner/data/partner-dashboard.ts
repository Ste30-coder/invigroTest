export const dashboardMetrics = {
  totalScans: { value: '1,250', trend: '+12%' },
  uniqueVisitors: { value: '840', trend: '+5%' },
  ordersGenerated: { value: '45', badge: 'New' },
  totalEarnings: { value: '₹12,450' },
  pendingPayout: { value: '₹3,200' }
};

export const recentCommissions = [
  { id: 'INV-8921', date: 'Oct 28, 2023', orderAmount: '4,250', commission: '637.50', status: 'Confirmed' },
  { id: 'INV-8915', date: 'Oct 27, 2023', orderAmount: '2,800', commission: '420.00', status: 'Pending' },
  { id: 'INV-8898', date: 'Oct 25, 2023', orderAmount: '12,400', commission: '1,860.00', status: 'Confirmed' },
  { id: 'INV-8882', date: 'Oct 24, 2023', orderAmount: '1,200', commission: '180.00', status: 'Confirmed' }
];

export const scanActivityChart = [
  { day: 1, scans: 35, conversions: 5 },
  { day: 2, scans: 45, conversions: 8 },
  { day: 3, scans: 40, conversions: 6 },
  { day: 4, scans: 55, conversions: 12 },
  { day: 5, scans: 80, conversions: 20, highlighted: true }, // peak
  { day: 6, scans: 70, conversions: 15 },
  { day: 7, scans: 55, conversions: 10 },
  { day: 8, scans: 75, conversions: 14 },
  { day: 9, scans: 60, conversions: 11 },
  { day: 10, scans: 50, conversions: 9 },
  { day: 11, scans: 38, conversions: 7 },
  { day: 12, scans: 110, conversions: 25, highlighted: true }, // peak
  { day: 13, scans: 70, conversions: 16 },
  { day: 14, scans: 45, conversions: 9 },
  { day: 15, scans: 60, conversions: 12 },
  { day: 16, scans: 82, conversions: 18 },
  { day: 17, scans: 60, conversions: 11 },
  { day: 18, scans: 48, scans: 32, conversions: 5 },
  { day: 19, scans: 45, conversions: 8 },
  { day: 20, scans: 85, conversions: 15, highlighted: true }, // peak
  { day: 21, scans: 70, conversions: 12 },
];
