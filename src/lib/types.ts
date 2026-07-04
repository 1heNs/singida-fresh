export type ProductCategory = "retail" | "wholesale" | "industrial";

export type BuyerType =
  | "home"
  | "shop"
  | "restaurant"
  | "hotel"
  | "supermarket"
  | "distributor"
  | "factory"
  | "wholesale";

export interface ProductSize {
  id: string;
  label: string;
  liters: number;
  price: number;
  unitNote?: string;
  minQty?: number;
}

export interface Product {
  slug: string;
  category: ProductCategory;
  name: string;
  tagline: string;
  description: string;
  image: string;
  badges: string[];
  sizes: ProductSize[];
  requestQuoteOnly?: boolean;
}

export interface Branch {
  id: string;
  name: string;
  region: string;
  address: string;
  phone: string[];
  whatsapp: string;
  lat: number;
  lng: number;
  hours: string;
  deliveryAreas: string[];
  products: string[];
}

export interface CartLine {
  id: string;
  productSlug: string;
  productName: string;
  sizeId: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderCustomer {
  name: string;
  phone: string;
  email?: string;
  buyerType: BuyerType;
  location: string;
  address: string;
  fulfillment: "pickup" | "delivery";
  branchId?: string;
  payment: "cash" | "mobile_money" | "bank_transfer";
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  customer: OrderCustomer;
  items: CartLine[];
  total: number;
  status: "new" | "confirmed" | "delivered" | "cancelled";
}

export interface WholesaleRequest {
  id: string;
  createdAt: string;
  businessName: string;
  contactName: string;
  phone: string;
  email?: string;
  region: string;
  buyerType: BuyerType;
  monthlyVolume: string;
  message?: string;
  status: "new" | "contacted" | "closed";
}

export interface DistributorApplication {
  id: string;
  createdAt: string;
  businessName: string;
  ownerName: string;
  phone: string;
  email: string;
  tin: string;
  businessType: string;
  region: string;
  monthlyDemand: string;
  status: "new" | "reviewing" | "approved" | "rejected";
}

export interface Recipe {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
  readTime: string;
  content: string[];
}
