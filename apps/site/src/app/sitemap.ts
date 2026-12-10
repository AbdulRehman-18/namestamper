import type { MetadataRoute } from "next";
import { siteUrl } from "./site-info";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
