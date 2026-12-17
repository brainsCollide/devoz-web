import { client, hasSanity } from "./client";
import * as C from "@/data/content.mjs";

// Kalau Sanity belum diisi / error / kosong, otomatis pakai konten lokal (src/data/content.mjs).
const REVAL = { next: { revalidate: 60 } };
const clean = (o) => Object.fromEntries(Object.entries(o || {}).filter(([, v]) => v !== null && v !== undefined));

// Terapkan hasil crop dari Studio ke URL gambar (parameter rect milik CDN Sanity).
const IMG = '{crop,"url":asset->url,"d":asset->metadata.dimensions}';
function cropped(img) {
  if (!img?.url) return null;
  const { url, crop: c, d } = img;
  if (!c || !d) return url;
  const px = (v, size) => Math.round(v * size);
  return `${url}?rect=${px(c.left, d.width)},${px(c.top, d.height)},${px(1 - c.left - c.right, d.width)},${px(1 - c.top - c.bottom, d.height)}`;
}

async function run(query) {
  if (!hasSanity) return null;
  try { return await client.fetch(query, {}, REVAL); }
  catch (e) { console.warn("[sanity]", e.message); return null; }
}
const single = async (type, fields, fb) => ({ ...fb, ...clean(await run(`*[_type=="${type}"][0]{${fields}}`)) });
const list = async (query, fb) => { const r = await run(query); return Array.isArray(r) && r.length ? r : fb; };

export async function getSettings() {
  const s = await single("siteSettings", `whatsapp,email,instagram,tagline,logo${IMG}`, C.settings);
  return { ...s, logo: cropped(s.logo) };
}
export const getHome = () => single("homePage", "heroPrefix,heroBusinesses,heroOwner,heroSuffix,heroPickerLabel,heroSubtitle,primaryCta,secondaryCta,ctaTitle,ctaDesc", C.home);
export const getAbout = () => single("aboutPage", "storyTitle,story,pillars,visionTitle,visionText,mission,values", C.about);
export const getPackageNotes = () => single("packageNotes", "hostingNote,terms", C.packageNotes);

export async function getHeading(page) {
  const r = await run('*[_type=="pageHeadings"][0].headings');
  return { ...C.headings.find((h) => h.page === page), ...clean((r || []).find((h) => h.page === page)) };
}
export async function getSteps() {
  const r = await run('*[_type=="servicesPage"][0].steps');
  return r?.length ? r : C.steps;
}
export async function getServices() {
  const r = await list('*[_type=="service"]|order(order asc){title,eyebrow,description,points,packageCategory}', C.services);
  return r.map((s) => ({ ...s, points: s.points || [] }));
}
export async function getPackageCategories() {
  const r = await list('*[_type=="packageCategory"]|order(order asc){name,packages[]{name,price,desc,highlight,features}}', C.packageCategories);
  return r.map((c) => ({ ...c, packages: (c.packages || []).map((p) => ({ ...p, features: p.features || [] })) }));
}
export const getTestimonials = () => list('*[_type=="testimonial"]|order(order asc){name,location,rating,text}', C.testimonials);
export const getClients = () => list(`*[_type=="client"]|order(order asc){name,url,logo${IMG}}`, C.clients)
  .then((r) => r.map((c) => ({ ...c, logo: typeof c.logo === "string" ? c.logo : cropped(c.logo) })));

export async function getProjects() {
  const r = await list(`*[_type=="project"]|order(order asc,_createdAt asc){"slug":slug.current,title,category,type,description,image${IMG},liveUrl,services,caseHeadline,studiKasus,"gallery":gallery[]${IMG}}`, C.projects);
  const url = (i) => (typeof i === "string" ? i : cropped(i)); // konten lokal sudah berupa string
  return r.map((p) => ({ ...p, image: url(p.image) })).filter((p) => p.slug && p.image).map((p) => ({ ...p, services: p.services || [], gallery: (p.gallery || []).map(url).filter(Boolean) }));
}
export async function getProject(slug) {
  return (await getProjects()).find((p) => p.slug === slug);
}