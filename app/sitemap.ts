import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/work/tickvane/", "/work/loadpulse/", "/work/manakamana-vet-center/"].map((path) => ({ url: `${SITE.url}${path}` }));
}
