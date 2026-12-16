// Isi Sanity dengan konten awal dari src/data/content.mjs (gambar ikut di-upload).
// Jalanin: npm run seed   (butuh NEXT_PUBLIC_SANITY_PROJECT_ID & SANITY_API_WRITE_TOKEN di .env)
import { createClient } from "@sanity/client";
import fs from "node:fs";
import path from "node:path";
import * as C from "../src/data/content.mjs";

const { NEXT_PUBLIC_SANITY_PROJECT_ID: projectId, NEXT_PUBLIC_SANITY_DATASET: dataset = "production", SANITY_API_WRITE_TOKEN: token } = process.env;
if (!projectId || !token) {
  console.error("Isi NEXT_PUBLIC_SANITY_PROJECT_ID dan SANITY_API_WRITE_TOKEN di .env dulu ya.");
  process.exit(1);
}
const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });

const cache = new Map();
async function img(src, key) {
  if (!src) return undefined;
  if (!cache.has(src)) {
    const file = path.join("public", src);
    if (!fs.existsSync(file)) return undefined;
    const a = await client.assets.upload("image", fs.createReadStream(file), { filename: path.basename(file) });
    cache.set(src, a._id);
  }
  return { ...(key ? { _key: key } : {}), _type: "image", asset: { _type: "reference", _ref: cache.get(src) } };
}
const keyed = (arr) => arr.map((x, i) => ({ _key: `k${i}`, ...x }));

const docs = [
  { _id: "siteSettings", _type: "siteSettings", ...C.settings },
  { _id: "homePage", _type: "homePage", ...C.home, heroImage: await img(C.home.heroImage) },
  { _id: "pageHeadings", _type: "pageHeadings", headings: keyed(C.headings) },
  { _id: "aboutPage", _type: "aboutPage", ...C.about, pillars: keyed(C.about.pillars), values: keyed(C.about.values) },
  { _id: "servicesPage", _type: "servicesPage", steps: keyed(C.steps) },
  { _id: "packageNotes", _type: "packageNotes", ...C.packageNotes },
  ...C.services.map((s, i) => ({ _id: `service-${i + 1}`, _type: "service", ...s, order: i + 1 })),
  ...C.packageCategories.map((c, i) => ({ _id: `packageCategory-${i + 1}`, _type: "packageCategory", name: c.name, order: i + 1, packages: keyed(c.packages) })),
  ...C.testimonials.map((t, i) => ({ _id: `testimonial-${i + 1}`, _type: "testimonial", ...t, order: i + 1 })),
  ...C.clients.map((c, i) => ({ _id: `client-${i + 1}`, _type: "client", ...c, order: i + 1 })),
];

for (const [i, p] of C.projects.entries()) {
  const gallery = [];
  for (const [j, g] of (p.gallery || []).entries()) { const v = await img(g, `g${j}`); if (v) gallery.push(v); }
  docs.push({
    _id: `project-${p.slug}`, _type: "project", title: p.title, slug: { _type: "slug", current: p.slug },
    category: p.category, type: p.type, description: p.description, image: await img(p.image), liveUrl: p.liveUrl,
    services: p.services, caseHeadline: p.caseHeadline, studiKasus: p.studiKasus, gallery, order: i + 1,
  });
}

const tx = client.transaction();
docs.forEach((d) => tx.createOrReplace(d));
await tx.commit();
console.log(`Selesai: ${docs.length} dokumen masuk ke Sanity. Buka /studio buat ngecek.`);
