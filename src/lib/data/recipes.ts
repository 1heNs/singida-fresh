import { Recipe } from "@/lib/types";

export const recipes: Recipe[] = [
  {
    slug: "crispy-chips-mayai",
    title: "Perfect Crispy Chips Mayai with Singida Fresh Oil",
    excerpt:
      "The secret to golden, crispy chips mayai without a heavy, greasy taste — using refined sunflower oil at the right temperature.",
    image: "/images/recipes/chips-mayai.jpg",
    category: "Frying",
    readTime: "5 min read",
    content: [
      "Chips mayai is a Tanzanian favourite, and the oil you fry with makes all the difference between a heavy, greasy plate and a light, crispy one.",
      "Heat Singida Fresh Refined Sunflower Oil to 175°C before adding your chips — a light sizzle, not a violent bubble, is the sign you're at the right temperature.",
      "Because Singida Fresh has a high smoke point and neutral taste, it lets the potato and egg flavours come through without an oily aftertaste.",
      "Drain fried chips on a wire rack rather than paper towels to keep them crisp for longer, then fold into your beaten eggs and fry until golden.",
    ],
  },
  {
    slug: "healthy-family-cooking-oil-tips",
    title: "5 Ways to Cook Healthier for Your Family Every Day",
    excerpt:
      "Simple, practical swaps for Tanzanian households that want healthier meals without sacrificing flavour.",
    image: "/images/recipes/family-cooking.jpg",
    category: "Healthy Living",
    readTime: "4 min read",
    content: [
      "Choose a cholesterol-free, Vitamin E-rich oil like Singida Fresh for everyday cooking — small daily choices add up over a lifetime.",
      "Measure your oil instead of pouring freely; a tablespoon is usually enough for a family-sized pan of vegetables.",
      "Reuse frying oil no more than twice, and always strain out food particles between uses to prevent it from breaking down.",
      "Pair fried foods with fresh vegetables and legumes to balance the plate.",
      "Store your cooking oil away from direct sunlight and heat to preserve its freshness and nutrients for longer.",
    ],
  },
  {
    slug: "restaurant-bulk-oil-management",
    title: "Bulk Oil Management Tips for Restaurants & Caterers",
    excerpt:
      "How hotels, restaurants and caterers can manage bulk sunflower oil stock for consistent quality and lower costs.",
    image: "/images/recipes/restaurant-kitchen.jpg",
    category: "Business Tips",
    readTime: "6 min read",
    content: [
      "Order in 10L or 20L jerrycans to reduce per-litre cost while maintaining a consistent supply for your kitchen.",
      "Keep a simple oil log — date opened, dishes fried, and colour/smell checks — to know exactly when to change your frying oil.",
      "Store unopened jerrycans in a cool, dark storeroom, and rotate stock using first-in-first-out (FIFO).",
      "Talk to your nearest Singida Fresh branch about a standing wholesale order — many hotels and caterers set up weekly or monthly deliveries with a dedicated account manager.",
    ],
  },
];

export function getRecipe(slug: string) {
  return recipes.find((r) => r.slug === slug);
}
