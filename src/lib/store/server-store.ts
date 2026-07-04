import { products as seedProducts } from "@/lib/data/products";
import {
  DistributorApplication,
  Order,
  Product,
  WholesaleRequest,
} from "@/lib/types";

interface ServerStore {
  orders: Order[];
  wholesaleRequests: WholesaleRequest[];
  distributorApplications: DistributorApplication[];
  products: Product[];
}

declare global {
  var __singidaStore: ServerStore | undefined;
}

function createStore(): ServerStore {
  return {
    orders: [],
    wholesaleRequests: [],
    distributorApplications: [],
    products: seedProducts.map((p) => ({ ...p, sizes: p.sizes.map((s) => ({ ...s })) })),
  };
}

export function getStore(): ServerStore {
  if (!global.__singidaStore) {
    global.__singidaStore = createStore();
  }
  return global.__singidaStore;
}

export function getStoreProducts() {
  return getStore().products;
}

export function getStoreProduct(slug: string) {
  return getStore().products.find((p) => p.slug === slug);
}
