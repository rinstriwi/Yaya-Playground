# Yaya's Playground

Rebuild Yaya's Playground menggunakan React, TypeScript, Vite, dan Tailwind CSS.

## Menjalankan project

```bash
npm install
npm run dev
```

Buka URL lokal yang ditampilkan Vite (biasanya http://localhost:5173).

## Build dan preview

```bash
npm run build
npm run preview
```

## Struktur

```text
src/
├── app/              # routing aplikasi
├── components/       # komponen UI reusable
├── games/
│   ├── color/        # Color Quest
│   ├── animals/      # Animal Friends
│   ├── counting/     # Counting Garden
│   ├── shapes/       # Shape Master
│   └── fashion/      # Fashion Studio
├── pages/            # halaman launcher
├── styles/           # global styling
└── main.tsx
```

## Catatan migrasi

- Semua lima permainan dipertahankan sebagai modul terpisah.
- Color Quest memakai 24 warna dan 10 pertanyaan per sesi.
- Animal Friends, Counting Garden, dan Shape Master mempertahankan format kuis pilihan ganda.
- Fashion Studio menyediakan pilihan karakter, kategori outfit, tema Sanrio & Friends-inspired, dan drag-and-drop maupun tap-to-equip.
- Ilustrasi karakter dan objek saat ini menggunakan SVG/emoji lokal sebagai placeholder yang bisa diganti aset final tanpa mengubah logika game.
- Tema Sanrio & Friends adalah koleksi outfit terinspirasi tema/warna, bukan aset karakter resmi.

## Deployment Vercel

Import repository ke Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
