# DevOz: aturan kerja

- Semua perubahan UI **wajib** mengikuti `docs/DEVOZ_DESIGN_GUIDELINES.md` (token warna, tipografi, layout, motion).
- Pakai kelas design system di `src/app/globals.css` (`wrap`, `section-y`, `label`, `h-display`, `h-section`, `btn-primary`, ...) dan warna token (`brand`, `navy`, `canvas`, dst.), bukan hex acak.
- Konten datang dari Sanity lewat `src/sanity/data.js` (fallback `src/data/content.mjs`). Jangan ubah nama field CMS tanpa alasan teknis dan jangan mengarang klien/testimoni/metrik.
- JavaScript (bukan TypeScript), Next.js App Router, copy gen z formal.
