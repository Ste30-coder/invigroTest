export const pendingApplication = {
  id: "APP-2024-0012",
  businessName: "Green Leaf Wellness",
  applicantName: "Sarah Jenkins",
  status: "Applied",
  date: "Oct 24, 2024",
  avatar: "/images/home/testimonial_user_courtney_1776403299233.png", // Reusing existing avatar
};

export const businessInformation = {
  legalName: "Green Leaf Boutique LLC",
  category: "Holistic Health",
  taxId: "**-***4592",
  location: "Portland, Oregon, USA",
};

export const bankDetails = {
  bankName: "Oregon Pacific Trust",
  accountHolder: "Green Leaf Boutique",
  routingNumber: "123456789",
  accountNumber: "**** 9012",
};

export const submittedDocuments = [
  {
    id: 1,
    name: "Business_License.pdf",
    meta: "VALID THRU 2026",
    type: "pdf",
  },
  {
    id: 2,
    name: "Storefront_Image.jpg",
    meta: "3.2 MB",
    type: "image",
  },
  {
    id: 3,
    name: "ID_Verification.pdf",
    meta: "OWNER ID VERIFIED",
    type: "id",
  }
];

export const approvalChecklist = [
  { id: 1, label: "Business legitimacy verified", checked: true },
  { id: 2, label: "Bank account verification pass", checked: true },
  { id: 3, label: "Conflict of interest check", checked: false },
];

export const partnerGeneratedCard = {
  id: "INV-P-00123",
  status: "PRE-GENERATED",
};
