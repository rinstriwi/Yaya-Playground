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

- Semua enam permainan tersedia sebagai modul terpisah: Color Quest, Animal Friends, Counting Garden, Shape Master, Fashion Studio, dan Big & Small.
- Color Quest memakai 24 warna dan 10 pertanyaan per sesi.
- Animal Friends, Counting Garden, dan Shape Master mempertahankan format kuis pilihan ganda.
- Fashion Studio menyediakan pilihan karakter, kategori outfit, enam tema dengan palet warna, dekorasi, rambut, aksesori, dan koleksi outfit yang berbeda, serta drag-and-drop maupun tap-to-equip.
- Big & Small berisi lima ronde untuk memilih benda paling besar atau paling kecil.
- Pertanyaan kuis dibacakan otomatis dalam bahasa Indonesia jika browser mendukung Speech Synthesis. Tombol Dengarkan tersedia untuk mengulang suara; Fashion Studio juga membacakan instruksi permainan.
- Ilustrasi karakter dan objek saat ini menggunakan CSS/emoji lokal sebagai placeholder yang bisa diganti aset final tanpa mengubah logika game.
- Tema Sanrio & Friends adalah koleksi outfit terinspirasi tema/warna, bukan aset karakter resmi.

## Deployment Vercel

Import repository ke Vercel. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
