export interface InventoryProduct {
  id: string;
  name: string;
  sku: string;
  image: string;
  category: string;
  variants: string;
  stock: number;
  maxStock: number;
  price: number;
  status: 'Active' | 'Draft' | 'Archived';
}

export interface InventoryStats {
  totalProducts: {
    value: string;
    change: string;
    trend: 'up' | 'down';
  };
  inStockItems: {
    value: string;
    label: string;
    status: 'Optimal' | 'Warning' | 'Critical';
  };
  lowStockAlerts: {
    value: string;
    label: string;
    status: 'Optimal' | 'Warning' | 'Critical';
  };
  revenuePerformance: {
    value: string;
    label: string;
  };
}

export const productStats: InventoryStats = {
  totalProducts: {
    value: '1,284',
    change: '+12%',
    trend: 'up',
  },
  inStockItems: {
    value: '942',
    label: 'Optimal',
    status: 'Optimal',
  },
  lowStockAlerts: {
    value: '18',
    label: 'Critical',
    status: 'Critical',
  },
  revenuePerformance: {
    value: '$24,850.00',
    label: 'This month (Active Products)',
  },
};

export const inventoryProducts: InventoryProduct[] = [
  {
    id: '1',
    name: 'Wild Salmon & Peas',
    sku: 'INV-SAL-001',
    image: '/images/products/salmon.jpg',
    category: 'Gourmet Kibble',
    variants: '3 Sizes',
    stock: 428,
    maxStock: 600,
    price: 54.99,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Grass-Fed Beef Pate',
    sku: 'INV-BEEF-004',
    image: '/images/products/beef.jpg',
    category: 'Organic Wet Food',
    variants: '1 Variant',
    stock: 8,
    maxStock: 100,
    price: 4.25,
    status: 'Draft',
  },
  {
    id: '3',
    name: 'Venison Jerky Strips',
    sku: 'INV-TRT-012',
    image: '/images/products/venison.jpg',
    category: 'Artisan Treats',
    variants: '2 Sizes',
    stock: 156,
    maxStock: 200,
    price: 18.50,
    status: 'Active',
  },
  {
    id: '4',
    name: 'Seasonal Turkey Feast',
    sku: 'INV-TUR-XMAS',
    image: '/images/products/turkey.jpg',
    category: 'Gourmet Kibble',
    variants: '1 Variant',
    stock: 0,
    maxStock: 100,
    price: 62.00,
    status: 'Archived',
  },
];

export const categoryOptions = [
  'All Categories',
  'Gourmet Kibble',
  'Organic Wet Food',
  'Artisan Treats',
  'Raw Nutrition',
];

export const statusOptions = [
  'All Status',
  'Active',
  'Draft',
  'Archived',
];

export const stockLevelOptions = [
  'Stock Level',
  'In Stock',
  'Low Stock',
  'Out of Stock',
];
