export const crmMetrics = {
  totalLeads: {
    value: "1,284",
    trend: "+12.4%",
    subtitle: "ACROSS ALL CHANNELS"
  },
  newToday: {
    value: "42",
    badge: "LATEST",
    subtitle: "PRIMARILY QR SCANS"
  },
  conversionRate: {
    value: "24.8%",
    target: "Target 30%",
    progress: 24.8
  }
};

export const pipelineStages = [
  { id: 1, name: "New", count: 482 },
  { id: 2, name: "Contacted", count: 315 },
  { id: 3, name: "Converted", count: 128 },
  { id: 4, name: "Lost", count: 59 },
];

export const recentInquiries = [
  {
    id: "#IN-8821",
    source: "QR Scan",
    sourceIcon: "QrCode",
    date: "Oct 24, 14:20",
    contactName: "Sarah Jenkins",
    contactEmail: "sarah.j@email.com",
    contactPhone: "",
    initials: "SJ",
    status: "CONTACTED",
    latestNote: "Interested in senior dog organic formulas...",
    notes: [
      {
        author: "James (Sales)",
        time: "2h ago",
        content: "Followed up via phone. Lead is curious about the subscription model for cat breeds."
      },
      {
        author: "System",
        time: "Yesterday",
        content: "QR Scanned at Paws Expo 2024. Location: Booth A12."
      }
    ]
  },
  {
    id: "#IN-8822",
    source: "WhatsApp",
    sourceIcon: "MessageCircle",
    date: "Oct 24, 11:45",
    contactName: "Michael Ross",
    contactEmail: "",
    contactPhone: "+44 7700 900077",
    initials: "MR",
    status: "NEW",
    latestNote: "Inquired about bulk order discount for ken...",
    notes: []
  },
  {
    id: "#IN-8823",
    source: "Manual Entry",
    sourceIcon: "User",
    date: "Oct 23, 16:10",
    contactName: "David Chen",
    contactEmail: "d.chen@provider.net",
    contactPhone: "",
    initials: "DC",
    status: "CONVERTED",
    latestNote: "Trial pack delivered. Customer highly sati...",
    notes: []
  }
];
