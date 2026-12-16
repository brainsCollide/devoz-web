# DevOz Web

```bash
npm install
npm run dev
```

Tanpa konfigurasi apa pun, situs jalan pakai konten lokal di `src/data/content.mjs`.

## Aktifkan Sanity CMS
1. Bikin project di https://www.sanity.io/manage (dataset `production`), salin **Project ID** ke `.env` (`NEXT_PUBLIC_SANITY_PROJECT_ID`).
2. Di Sanity Manage > API > CORS origins, tambahkan `http://localhost:3000` (dan domain produksi) dengan *Allow credentials*.
3. (Opsional, isi konten awal otomatis) Bikin token **Editor** di Manage > API > Tokens, taruh di `SANITY_API_WRITE_TOKEN`, lalu `npm run seed`.
4. Buka `http://localhost:3000/studio` dan login.

Konten di-refresh otomatis maksimal tiap 60 detik. Kalau suatu bagian kosong di Sanity, situs memakai konten lokal sebagai cadangan.
