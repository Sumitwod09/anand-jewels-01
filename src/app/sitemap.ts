import { MetadataRoute } from "next";
import { FEATURED_PRODUCTS, CATEGORIES } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aanandajewellers.com";

  // Base pages
  const routes = [
    "",
    "/gold",
    "/silver",
    "/diamond",
    "/bridal",
    "/daily-wear",
    "/custom-order",
    "/wholesale",
    "/auth",
    "/cart",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  // Product pages
  const productEntries = FEATURED_PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  // Category pages
  const categoryEntries = CATEGORIES.map((category) => ({
    url: `${baseUrl}/${category.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...routes, ...productEntries, ...categoryEntries];
}
