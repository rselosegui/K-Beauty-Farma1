
export enum ProductSource {
  LOCAL_SPAIN = 'LOCAL_SPAIN',
  DROPSHIP_ROTTERDAM = 'DROPSHIP_ROTTERDAM'
}

export interface PricingTier {
  minQty: number;
  discountPercent: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  description: string;
  basePrice: number; // Wholesale price before volume discount
  rrp: number; // Recommended Retail Price
  stock: number; // Real number for LOCAL, or arbitrary high number for DROPSHIP
  source: ProductSource;
  image: string;
  tags: string[];
  ingredients: string; // INCI
  usage: string;
  tiers: PricingTier[];
}

export interface CartItem extends Product {
  quantity: number;
  appliedPrice: number;
}

export interface User {
  id: string;
  companyName: string;
  cif: string;
  licenseNumber: string;
  email: string;
  role: 'ADMIN' | 'PHARMACY';
  isVerified: boolean;
  totalSpend?: number; // For Admin view
  creditLimit?: number; // New: For Financial view
  creditUsed?: number; // New: For Financial view
  stockAlerts?: string[]; // IDs of products user wants to be notified about
}

export interface Order {
  id: string;
  customerId: string; // Link order to user
  customerName: string;
  date: string;
  status: 'PENDING' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED';
  total: number;
  items: CartItem[];
  trackingNumber?: string;
  trackingCarrier?: string;
}

export interface Resource {
  id: string;
  title: string;
  type: 'PDF' | 'IMAGE' | 'VIDEO';
  category: 'MARKETING' | 'TRAINING' | 'LEGAL';
  size: string;
  url: string;
}

export interface Invoice {
  id: string;
  orderId: string;
  date: string;
  dueDate: string;
  amount: number;
  status: 'PAID' | 'PENDING' | 'OVERDUE';
  pdfUrl: string;
}

export interface Coupon {
  id: string;
  code: string;
  type: 'PERCENTAGE' | 'FIXED';
  value: number; // 10 for 10% or 10€
  minSpend: number;
  active: boolean;
  usageCount: number;
}

export interface Quote {
  id: string;
  date: string;
  name: string; // User given name e.g. "Pedido Verano"
  items: CartItem[];
  total: number;
}
