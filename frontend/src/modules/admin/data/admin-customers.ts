import { ShieldCheck, Zap, Star } from 'lucide-react';

export const b2bApplications = [
  {
    id: 1,
    businessName: "Paws & Whiskers Ltd",
    submittedAt: "2h ago",
    icon: "store",
  },
  {
    id: 2,
    businessName: "PetCare Global LLC",
    submittedAt: "yesterday",
    icon: "globe",
  },
  {
    id: 3,
    businessName: "Royal Canine Dist.",
    submittedAt: "3 days ago",
    icon: "building",
  }
];

export const invoiceAlerts = [
  {
    id: 1,
    daysOverdue: 14,
    businessName: "Elite Grooming Co.",
    amount: "₹4,20,500",
  },
  {
    id: 2,
    daysOverdue: 8,
    businessName: "The Pet Sanctuary",
    amount: "₹1,85,000",
  }
];

export const b2bAccounts = [
  {
    id: "INV-B2B-0092",
    businessName: "Bark Avenue Bulk",
    gstin: "07AAACR1234F1Z1",
    tier: "Platinum",
    creditLimit: "₹15,00,000",
    outstanding: "₹2,45,000",
    status: "active",
  },
  {
    id: "INV-B2B-0104",
    businessName: "Metropolis Vet Services",
    gstin: "27ABCDE5678G2Z2",
    tier: "Gold",
    creditLimit: "₹5,00,000",
    outstanding: "₹0",
    status: "active",
  },
  {
    id: "INV-B2B-0081",
    businessName: "EcoPets Organics",
    gstin: "19GHIJK9012H3Z3",
    tier: "Silver",
    creditLimit: "₹2,00,000",
    outstanding: "₹4,20,500",
    status: "alert",
  }
];

export const quickAdjustmentOptions = {
  accounts: ["Bark Avenue Bulk", "Metropolis Vet Services", "EcoPets Organics"],
  tiers: ["Platinum", "Gold", "Silver", "Bronze"],
  managers: ["Ananya R.", "Rahul S.", "Vikram K."]
};

export const partnerStats = {
  weeklyVolume: "₹1.2 Cr",
  paymentRating: "98.4%"
};
