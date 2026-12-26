import type { MetadataRoute } from "next";
import { SERVICES } from "@/lib/services";
import { ARTICLES } from "@/lib/insights";
import { PRODUCTS } from "@/lib/products";

const SITE_URL = "https://www.willowvibe.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    ...SERVICES.map((service) => `/services/${service.slug}`),
    "/case-studies",
    "/insights",
    ...ARTICLES.map((article) => `/insights/${article.slug}`),
    "/products",
    ...PRODUCTS.flatMap((product) => (product.slug ? [`/products/${product.slug}`] : [])),
    "/work-with-us",
    "/about",
    "/contact",
    "/privacy",
    "/terms",
  ];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
