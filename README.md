# Nusantara Cigarette Group — Company Profile Website

Website company profile modern untuk perusahaan pabrik rokok. Frontend-only (tanpa backend/database/login/e-commerce nyata).

## Tech Stack
- React 18 + Vite
- Tailwind CSS
- React Router v6
- Framer Motion
- Lucide Icons

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka http://localhost:5173

Build produksi:
```bash
npm run build
npm run preview
```

## Struktur Folder

```
src/
  components/   -> komponen reusable (Navbar, Footer, Card, dll)
  layouts/      -> MainLayout (navbar + footer + outlet)
  pages/        -> 19 halaman (Home, About, Products, dst)
  data/         -> sumber data JSON lokal (produk, berita, galeri, dll)
  locales/      -> id.json & en.json untuk multi-language
  hooks/        -> useLanguage (context i18n), useScrollTop
  utils/        -> helper format tanggal, slug, dll
```

## Catatan Penting
- Semua tombol yang mengarah ke pembelian/e-commerce (Buy Now, Apply, Online Store)
  diarahkan ke halaman `/coming-soon`.
- Semua data (produk, berita, galeri, direksi, dll) berasal dari file JSON statis
  di `src/data/`, sehingga mudah diganti dengan REST API/CMS di kemudian hari —
  cukup ganti sumber import JSON dengan fetch API.
- Gambar menggunakan layanan placeholder bebas lisensi: Unsplash & Picsum.
  Ganti dengan aset asli perusahaan sebelum go-live.
- Multi-language (ID/EN) menggunakan React Context (`useLanguage`) yang membaca
  `src/locales/id.json` dan `src/locales/en.json`. Tombol switch bahasa ada di navbar.
- SEO dasar (meta title, description, Open Graph, robots.txt, sitemap.xml) sudah
  disiapkan di `index.html` dan folder `public/`.

## Pengembangan Selanjutnya
- Hubungkan `src/data/*.json` ke REST API / CMS (Strapi, Sanity, WordPress headless, dll)
- Tambahkan backend untuk form Contact & Newsletter
- Implementasikan e-commerce sesungguhnya menggantikan halaman Coming Soon
- Tambahkan sistem admin panel untuk mengelola konten
