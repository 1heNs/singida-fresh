import { MetadataRoute } from "next";
import { products } from "@/lib/data/products";
import { recipes } from "@/lib/data/recipes";

const SITE_URL = "https://www.singidafresh.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/products",
    "/wholesale",
    "/distributors",
    "/branches",
    "/about",
    "/recipes",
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

  const recipeRoutes = recipes.map((r) => ({
    url: `${SITE_URL}/recipes/${r.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...productRoutes, ...recipeRoutes];
}
