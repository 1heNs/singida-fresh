import { Product } from "@/lib/types";

export const products: Product[] = [
  {
    slug: "retail-refined-sunflower-oil",
    category: "retail",
    name: "Singida Fresh Refined Sunflower Oil",
    tagline: "Ladha Halisi, Afya Bora, Furaha Tele",
    description:
      "Our flagship 100% pure refined sunflower oil — cholesterol free, rich in Vitamin E, and trusted by Tanzanian families since 2004. Perfect for cooking, baking, and frying, in convenient household sizes.",
    image: "/images/products/retail-bottle.jpg",
    badges: ["100% Pure Quality", "Cholesterol Free", "Rich in Vitamin E", "Healthy for Your Family"],
    sizes: [
      { id: "1l", label: "1 Litre Bottle", liters: 1, price: 7500, image: "/products.png" },
      { id: "3l", label: "3 Litre Bottle", liters: 3, price: 21500, image: "/sizes/3l.jpg" },
      { id: "5l", label: "5 Litre Jerrycan", liters: 5, price: 35000, image: "/sizes/5l.jpg" },
      { id: "8.5kg-bucket", label: "8.5kg Bucket", liters: 9.2, price: 63000, image: "/sizes/8.5kg-bucket.jpg" },
      { id: "8.5kg-jerrycan", label: "8.5kg Jerrycan", liters: 9.2, price: 63000, image: "/sizes/8.5kg-jerrycan.jpg" },
    ],
  },
  {
    slug: "wholesale-cartons",
    category: "wholesale",
    name: "Singida Fresh — Wholesale Cartons & Jerrycans",
    tagline: "Better margins for shops, supermarkets & caterers",
    description:
      "Bulk packaging for retailers, supermarkets, hotels, restaurants and caterers. Ordering in carton or jerrycan volumes unlocks wholesale pricing automatically — with dedicated support and fast branch delivery.",
    image: "/images/products/wholesale-carton.jpg",
    badges: ["Bulk Discounts", "Fast Branch Delivery", "Dedicated Account Support"],
    sizes: [
      { id: "carton-12x1l", label: "Carton of 12 x 1L", liters: 12, price: 84000, minQty: 5, image: "/sizes/carton-12x1l.jpg" },
      { id: "carton-6x3l", label: "Carton of 6 x 3L", liters: 18, price: 123000, minQty: 5, image: "/sizes/carton-6x3l.jpg" },
      { id: "carton-4x5l", label: "Carton of 4 x 5L", liters: 20, price: 132000, minQty: 5, image: "/sizes/carton-4x5l.jpg" },
      { id: "10l-bucket", label: "10 Litre Bucket", liters: 10, price: 68000, minQty: 10, image: "/sizes/10l-bucket.jpg" },
      { id: "10l-jerrycan", label: "10 Litre Jerrycan", liters: 10, price: 68000, minQty: 10, comingSoon: true },
      { id: "17kg-bucket", label: "17kg Bucket", liters: 18.5, price: 126000, minQty: 10, image: "/sizes/17kg-bucket.jpg" },
      { id: "17kg-jerrycan", label: "17kg Jerrycan", liters: 18.5, price: 126000, minQty: 10, image: "/sizes/17kg-jerrycan.jpg" },
      { id: "20l-bucket", label: "20 Litre Bucket", liters: 20, price: 132000, minQty: 10, image: "/sizes/20l-bucket.jpg" },
      { id: "20l-jerrycan", label: "20 Litre Jerrycan", liters: 20, price: 132000, minQty: 10, image: "/sizes/20l-jerrycan.jpg" },
    ],
  },
  {
    slug: "industrial-bulk-supply",
    category: "industrial",
    name: "Singida Fresh — Industrial Bulk Supply",
    tagline: "For food manufacturers & large-scale kitchens",
    description:
      "High-volume refined sunflower oil supply for food industries, manufacturers and institutional kitchens. Custom volumes, contract pricing and scheduled delivery available — request a quote and our team will respond within one business day.",
    image: "/images/products/industrial-drum.jpg",
    badges: ["Custom Volumes", "Contract Pricing", "Scheduled Delivery"],
    requestQuoteOnly: true,
    sizes: [
      { id: "20l-bulk", label: "20 Litre Jerrycan (Bulk Order)", liters: 20, price: 0, unitNote: "Request quote", image: "/process/packaging.jpg" },
      { id: "210l-drum", label: "210 Litre Drum", liters: 210, price: 0, comingSoon: true },
    ],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string) {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}
