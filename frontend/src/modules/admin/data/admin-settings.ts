export const notificationTriggers = [
  { id: 1, event: "Order Confirmed", email: true, whatsapp: true, adminPush: true },
  { id: 2, event: "Order Shipped", email: true, whatsapp: true, adminPush: false },
  { id: 3, event: "Low Stock Alert (<10)", email: true, whatsapp: false, adminPush: true },
  { id: 4, event: "New Partner Sign-up", email: true, whatsapp: false, adminPush: true }
];
