export const partnerTiers = [
  {
    name: 'Standard',
    commission: '5%',
    description: 'Immediate access upon application approval. Perfect for starting your journey.',
    perks: ['On approval', 'Digital badge'],
    icon: 'star'
  },
  {
    name: 'Silver',
    commission: '7%',
    description: 'Enhanced rewards for our active partners reaching consistent milestones.',
    perks: ['10+ Orders', 'Priority support'],
    icon: 'star',
    recommended: true
  },
  {
    name: 'Gold',
    commission: '10%',
    description: 'Premium status for top-tier advocates with exclusive marketing collaborations.',
    perks: ['50+ Orders', 'Early access products'],
    icon: 'sparkles',
    premium: true
  }
];

export const businessTypes = [
  { id: 'veterinary', label: 'Veterinary Clinic', icon: 'stethoscope' },
  { id: 'kennel', label: 'Kennel', icon: 'home' },
  { id: 'breeder', label: 'Breeder', icon: 'paw' },
  { id: 'hostel', label: 'Pet Hostel', icon: 'building' },
  { id: 'shop', label: 'Pet Shop', icon: 'shopping-bag' },
  { id: 'other', label: 'Other', icon: 'more-horizontal' }
];
