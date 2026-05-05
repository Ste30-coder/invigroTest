export const currentTier = {
  name: 'Silver Tier',
  activeSince: 'January 2024',
  progress: 81.5,
  target: 100,
  nextTier: 'Gold',
  amountToNext: '18,500',
  benefits: ['15% Volume Discount', 'Net-15 Payments']
};

export const tiers = [
  { name: 'Bronze', discount: '10%', req: '10k+ Annual Spend', terms: 'Pre-paid Terms', shipping: 'Standard Shipping', status: 'ACHIEVED' },
  { name: 'Silver', discount: '15%', req: '50k+ Annual Spend', terms: 'Net-15 Terms', shipping: 'Email Support', status: 'CURRENT' },
  { name: 'Gold', discount: '20%', req: '100k+ Annual Spend', terms: 'Net-30 Terms', accountManager: true, shipping: 'Priority Shipping', status: 'UPGRADE' },
  { name: 'Platinum', discount: '25%', req: '500k+ Annual Spend', terms: 'Custom Terms', accountManager: true, shipping: 'Free White-glove Shipping', extra: 'Co-marketing Support', status: 'ELITE' },
];

export const featureMatrix = [
  { feature: 'Tier Discount', bronze: '10%', silver: '15%', gold: '20%', platinum: '25%' },
  { feature: 'Payment Window', bronze: 'Pre-paid', silver: 'Net-15', gold: 'Net-30', platinum: 'Flexible' },
  { feature: 'Early Access Products', bronze: '-', silver: '-', gold: 'yes', platinum: 'yes' },
  { feature: 'Dedicated Logistics', bronze: '-', silver: '-', gold: '-', platinum: 'yes' },
  { feature: 'Custom Packaging Options', bronze: '-', silver: '-', gold: '-', platinum: 'yes' },
];
