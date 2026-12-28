import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL?.startsWith("https://") ? process.env.NEXT_PUBLIC_APP_URL : "https://www.mirqath.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/levels", "/levels/foundation", "/levels/intermediate", "/levels/advanced", "/how-we-teach", "/roadmap", "/faq", "/contact", "/register/student", "/register/teacher", "/login", "/privacy"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.6,
  }));
}
