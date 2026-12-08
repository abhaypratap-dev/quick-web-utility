import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://quickzaps.net";
  const lastModified = new Date();

  const routes = [
    "",
    "/about-us",
    "/services",
    "/contact-us",
    "/blogs",
    "/reviews",
    "/careers",
    "/privacy-policy",
    "/terms-and-conditions",
    "/chargeback-refund-policy",
    "/business-profile",
    "/company-profile",
    "/risk-management",
    "/agreements",
    "/grievance",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
