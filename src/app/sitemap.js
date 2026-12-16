import { getProjects } from "@/sanity/data";

const base = "https://www.dev-oz.com";

export default async function sitemap() {
  const pages = [["", 1], ["/tentang", 0.7], ["/layanan", 0.8], ["/portfolio", 0.8], ["/paket", 0.9], ["/kontak", 0.7]]
    .map(([path, priority]) => ({ url: base + path, lastModified: new Date(), changeFrequency: "weekly", priority }));
  const projects = (await getProjects()).map((p) => ({ url: `${base}/project/${p.slug}`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 }));
  return [...pages, ...projects];
}
