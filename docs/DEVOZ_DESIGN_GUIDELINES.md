# DevOz Design Guidelines

Sumber kebenaran visual DevOz. Arah: **Premium Tech Studio · intensitas MODERATE · dominan putih · identitas biru · komposisi editorial + asimetris**.

## Token (src/app/globals.css)
| Token | Hex | Pakai untuk |
|---|---|---|
| `brand` | #0156D6 | aksen utama, CTA primer, label |
| `navy` | #0B1B38 | heading, blok gelap terpilih (CTA, visi, paket unggulan) |
| `bright` | #2563EB | hover/aksen sekunder |
| `softblue` / `canvas` | #DBEAFE / #EFF6FF | band section, teks di atas navy |
| `surface` / `line` | #F8FAFC / #E2E8F0 | latar alternatif, border |
| `mute` / `ink2` / `ink` | #94A3B8 / #475569 / #1E293B | metadata, body, teks utama |

Putih tetap dominan. Navy hanya untuk satu-dua blok per halaman. Jangan tambah warna baru tanpa alasan desain.

## Tipografi
- **Plus Jakarta Sans** (`@fontsource-variable`, lokal) untuk semua teks. **Geist Mono** untuk label, nomor, metadata (`.label`, `font-mono`).
- Kelas: `.h-display` (hero/page title), `.h-section` (judul section), `.lead` (pengantar), `.label` (mono uppercase kecil).
- Judul bisa menyorot kata dengan `*kata*` (komponen `Rich`), berlaku juga untuk field di Sanity.

## Layout
- `.wrap` (maks 1200px) dan `.wrap-wide` (1320px); gutter 20 / 28 / 40px (mobile / tablet / desktop). Grid 12 kolom.
- `.section-y`: 72px mobile, 96px tablet, 128px desktop.
- Radius: kartu/panel 16-20px, tombol 10-12px. Border hairline `line` dibanding shadow berat.
- Variasi wajib: jangan semua section center + kartu identik. Pakai baris bernomor, kolom sticky, offset vertikal, band berwarna, dan satu blok navy terpilih.

## Komponen
Tombol `.btn-primary` (brand → navy saat hover) dan `.btn-ghost`; header bar penuh dengan nomor di menu mobile; `ProjectCard` punya varian `feature` (lebar) dan default (offset); `CTA` panel navy dengan grid + glow.

## Motion
Framer Motion lewat `Reveal` (fade-up halus, sekali, menghormati `prefers-reduced-motion`). Hover: pergeseran kecil / skala gambar 1.03. Tanpa parallax dan animasi floating.

## Aturan konten
Jangan mengarang klien, metrik, testimoni, atau proyek. Semua konten datang dari Sanity (fallback `src/data/content.mjs`). Copy: gen z formal, bukan korporat.

## Analisis referensi
> Catatan: dianalisis dari pemahaman umum atas situs-situsnya, belum lewat browsing langsung. Tinjau ulang bila perlu.

| Referensi | Yang khas | Dipelajari | Cocok untuk DevOz | Jangan ditiru |
|---|---|---|---|---|
| Moving Brands | Studio brand, cerita tiap project, konsistensi lintas karya | Portfolio sebagai narasi | Studi kasus + metadata project | Gaya brand agency besar yang abstrak |
| Drool | Tipografi sebagai pemeran utama, identitas berani | Headline besar, karakter | Heading tight-tracking + sorotan kata | Eksperimen imersif yang mengorbankan keterbacaan |
| Tubik Studio | Storytelling portfolio, variasi komposisi antar project | Ritme grid yang tidak seragam | Project feature lebar + kartu offset | Ilustrasi dan palet multiwarna |
| Parallax | Desain + engineering, tipografi modern | Kesan teknis yang dewasa | Label mono, detail bergaya terminal/browser | Nuansa gelap total |
| Cosmos Studio | Layanan dan proses yang kredibel | Katalog layanan jelas | Layanan bernomor + timeline proses | Jargon enterprise |
| Apple | Hierarki, spasi, presisi detail | Disiplin spasi dan polish | Whitespace, hairline, micro-interaction | Layout produk dan minimalisme ekstrem |

Hasilnya harus tetap terlihat seperti DevOz: putih, biru, mono-label, komposisi editorial.
