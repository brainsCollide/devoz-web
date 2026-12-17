import { defineType, defineField } from "sanity";

const f = (name, type, title, o = {}) => defineField({ name, type, title, ...o });
const strs = (name, title) => f(name, "array", title, { of: [{ type: "string" }] });
const items = (name, title, fields) => f(name, "array", title, { of: [{ type: "object", fields }] });
const single = (name, title, fields) => defineType({ name, title, type: "document", fields });
const order = f("order", "number", "Urutan (kecil tampil duluan)");
const doc = (name, title, fields) => defineType({ name, title, type: "document", fields: [...fields, order], orderings: [{ title: "Urutan", name: "order", by: [{ field: "order", direction: "asc" }] }] });

export const schemaTypes = [
  single("siteSettings", "Pengaturan Situs", [
    f("whatsapp", "string", "Nomor WhatsApp (format 628xxx, tanpa +)"),
    f("email", "string", "Email"),
    f("instagram", "url", "Link Instagram"),
    f("tagline", "text", "Tagline footer", { rows: 2 }),
    f("logo", "image", "Logo header (opsional)", { options: { hotspot: true }, description: "PNG transparan, idealnya melebar. Klik ikon crop untuk memotong." }),
  ]),
 single("homePage", "Homepage", [
  f("heroPrefix", "string", "Judul baris 1 (contoh: Website untuk)"),
  strs("heroBusinesses", "Pilihan jenis bisnis (yang pertama tampil default)"),
  f("heroOwner", "string", "Kata setelah jenis bisnis (contoh: kamu,)"),
  f("heroSuffix", "string", "Judul baris 3"),
  f("heroPickerLabel", "string", "Label pilihan (contoh: Bisnismu:)"),
  f("heroSubtitle", "text", "Sub judul hero", { rows: 3 }),
  f("primaryCta", "string", "Teks tombol utama"),
  f("secondaryCta", "string", "Teks tombol kedua"),
  f("ctaTitle", "string", "Judul CTA bawah", { description: "Bungkus kata dengan *bintang* biar ke-highlight." }),
  f("ctaDesc", "text", "Deskripsi CTA bawah", { rows: 2 }),
]),
  single("pageHeadings", "Judul Halaman", [
    items("headings", "Judul tiap halaman", [
      f("page", "string", "Halaman", { options: { list: ["tentang", "layanan", "portfolio", "paket", "kontak"] } }),
      f("eyebrow", "string", "Label kecil"),
      f("title", "string", "Judul", { description: "Bungkus kata dengan *bintang* biar ke-highlight biru." }),
      f("desc", "text", "Deskripsi", { rows: 2 }),
    ]),
  ]),
  single("aboutPage", "Halaman Tentang", [
    f("storyTitle", "string", "Judul cerita"),
    strs("story", "Paragraf cerita"),
    items("pillars", "3 pilar", [f("title", "string", "Judul"), f("desc", "text", "Deskripsi", { rows: 2 })]),
    f("visionTitle", "string", "Judul visi"),
    f("visionText", "text", "Isi visi", { rows: 3 }),
    strs("mission", "Misi"),
    items("values", "Nilai (disarankan 4)", [f("title", "string", "Judul"), f("desc", "text", "Deskripsi", { rows: 2 })]),
  ]),
  single("servicesPage", "Alur Kerja", [items("steps", "Langkah kerja", [f("title", "string", "Judul"), f("desc", "text", "Deskripsi", { rows: 2 })])]),
  single("packageNotes", "Catatan Paket", [f("hostingNote", "text", "Catatan hosting", { rows: 2 }), strs("terms", "Syarat & ketentuan")]),
  doc("service", "Layanan", [
    f("title", "string", "Nama layanan"),
    f("eyebrow", "string", "Label kecil"),
    f("description", "text", "Deskripsi", { rows: 3 }),
    strs("points", "Poin keunggulan"),
    f("packageCategory", "string", "Nama kategori paket (harga 'mulai dari' diambil dari sini)"),
  ]),
  doc("packageCategory", "Kategori Paket", [
    f("name", "string", "Nama kategori"),
    items("packages", "Paket", [
      f("name", "string", "Nama paket"),
      f("price", "string", "Harga (contoh: Rp 1.500.000)"),
      f("desc", "text", "Deskripsi singkat", { rows: 2 }),
      f("highlight", "boolean", "Tandai 'Paling laris'"),
      strs("features", "Fitur"),
    ]),
  ]),
  doc("project", "Project", [
    f("title", "string", "Judul"),
    f("slug", "slug", "Slug", { options: { source: "title" } }),
    f("category", "string", "Kategori (contoh: Business Website)"),
    f("type", "string", "Tipe", { options: { list: ["client", "concept"] }, initialValue: "client" }),
    f("description", "text", "Deskripsi singkat", { rows: 3 }),
    f("image", "image", "Gambar cover", { options: { hotspot: true } }),
    f("liveUrl", "url", "Link website live (opsional)"),
    strs("services", "Layanan yang dikerjakan"),
    f("caseHeadline", "string", "Headline studi kasus"),
    f("studiKasus", "text", "Studi kasus", { rows: 8 }),
    f("gallery", "array", "Galeri", { of: [{ type: "image", options: { hotspot: true } }] }),
  ]),
  doc("testimonial", "Testimoni", [
    f("name", "string", "Nama"),
    f("location", "string", "Kota / bisnis"),
    f("rating", "number", "Rating (1-5)", { validation: (r) => r.min(1).max(5), initialValue: 5 }),
    f("text", "text", "Isi testimoni", { rows: 4 }),
  ]),
  doc("client", "Klien", [f("name", "string", "Nama klien"), f("logo", "image", "Logo (opsional, kalau kosong tampil teks)", { options: { hotspot: true } }), f("url", "url", "Link (opsional)")]),
];