import { MetadataRoute } from "next";
import { products } from "@/lib/data/products";

const SITE_URL = "https://www.singidafresh.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/wholesale",
    "/distributors",
    "/branches",
    "/about",
    "/contact",
    "/cart",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
  }));

  const productRoutes = products.map((p) => ({
    url: `${SITE_URL}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes];
}
