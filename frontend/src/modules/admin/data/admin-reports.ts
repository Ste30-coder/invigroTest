export const reportMetrics = {
  totalRevenue: { value: "₹4,28,450.00", trend: "+12.5%" },
  avgOrderValue: { value: "₹1,840.50", trend: "+4.2%" },
  totalOrders: { value: "2,328", trend: "-1.2%" }
};

export const geoDistribution = [
  { region: "Bengaluru", percentage: 34 },
  { region: "Mumbai", percentage: 22 },
  { region: "Delhi NCR", percentage: 18 }
];

export const financeSettlements = [
  { id: "#INV-9902", cgst: "122.40", sgst: "122.40", paymentMethod: "UPI / GPay", paymentIcon: "UPI", status: "Settled", amount: "₹2,448.00" },
  { id: "#INV-9901", cgst: "45.00", sgst: "45.00", paymentMethod: "Visa **** 4242", paymentIcon: "Visa", status: "Refunded", amount: "-₹900.00" },
  { id: "#INV-9899", cgst: "210.00", sgst: "210.00", paymentMethod: "Store QR", paymentIcon: "QR", status: "Settled", amount: "₹4,200.00" }
];
