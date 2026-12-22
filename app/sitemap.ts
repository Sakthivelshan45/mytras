import type { MetadataRoute } from "next";
import { studioServices } from "@/data/services";

const baseUrl = "https://mytras.example";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/customization",
    "/book-appointment",
    "/about",
    "/contact",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ];

  return [
    ...staticRoutes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date() })),
    ...studioServices.map(({ slug }) => ({ url: `${baseUrl}/services/${slug}`, lastModified: new Date() })),
  ];
}
