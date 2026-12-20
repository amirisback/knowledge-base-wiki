# Atomic Phases — Panduan Mitra KopiKini (Knowledge Base / Wiki)

Dokumen rencana eksekusi bertahap untuk pembangunan portal dokumentasi & pusat SOP mitra waralaba **Panduan Mitra KopiKini** berbasis Next.js 16 (App Router), React 19, TypeScript strict, dan Tailwind CSS v4.

## Fase 1 — Cleanup Template & Konfigurasi Proyek
- Hapus rute demo `src/app/demo-encryption/`.
- Perbarui `.env` (`NEXT_PUBLIC_APP_NAME`, `NEXT_PUBLIC_SITE_TITLE`, `NEXT_PUBLIC_SITE_DESCRIPTION`).
- Perbarui `src/app/manifest.ts`, `src/lib/seo.ts`, `src/app/sitemap.ts`.
- Sinkronkan `src/dictionaries/id.json` dan `src/dictionaries/en.json` dengan struktur key identik (mempertahankan seluruh key lama termasuk `demo`).
- Perbarui `e2e/app.test.ts` (hapus import `demo-encryption/actions` dan sesuaikan nama manifest) serta `playwright/app.browser.ts`.

## Fase 2 — Design System, Aset Visual SVG & Utilitas Core
- Definisikan token warna Clean Technical Docs Neutral + Forest Accent (`--primary: #166534`, dark `#4ade80`), callout tokens (Tips=emerald, Info=sky, Peringatan=amber), typography, dan `@media print` SOP print-friendly di `src/app/globals.css`.
- Buat aset SVG bespoke di `public/images/`:
  - `kopikini-mark.svg` (identitas brand)
  - `sop-workflow.svg` (diagram alur operasional gerai)
  - `equipment-layout.svg` (skema tata letak bar & peralatan)
- Buat icon set inline SVG di `src/app/_components/icons.tsx` (tanpa package tambahan).

## Fase 3 — Data Dummy JSON, Types & Library Logika
- Buat definisi tipe strict di `src/lib/wiki-types.ts`.
- Buat data JSON terstruktur di `src/data/`:
  - `categories.json` (4 kategori)
  - `articles.json` (12 artikel SOP lengkap dengan callout, langkah bernomor, tabel spesifikasi, checklist)
  - `faqs.json` (14 FAQ terstruktur per topik)
  - `onboarding.json` (4 fase, 16 tugas checklist)
  - `changelog.json` (5 pembaruan SOP terbaru)
- Buat helper `src/lib/wiki-data.ts`, `src/lib/wiki-search.ts`, `src/lib/wiki-progress.ts`.
- Tambahkan unit test di `src/lib/__tests__/` (`wiki-search.test.ts`, `wiki-progress.test.ts`, `wiki-data.test.ts`).

## Fase 4 — Shared Components & Pencarian Global (`Ctrl+K`)
- `site-header.tsx` & `site-footer.tsx` (tanpa merender `ThemeSwitcher` / `LanguageSwitcher` di UI).
- `command-search-modal.tsx` (`Ctrl+K` / `Cmd+K`, navigasi keyboard, tab filter Semua/Panduan/FAQ, highlight kata kunci via `highlight-text.tsx`).
- Komponen dokumentasi 3-kolom: `docs-shell.tsx`, `docs-sidebar.tsx` (drawer di mobile), `toc-aside.tsx` (scroll-spy), `callout-box.tsx`, `doc-actions.tsx` (salin tautan & cetak SOP), `heading-anchor.tsx`, `helpful-feedback.tsx` (`localStorage`).
- Komponen halaman fitur: `faq-browser.tsx`, `onboarding-tracker.tsx`, `support-form.tsx`.

## Fase 5 — Implementasi Rute Halaman
- `/` — Help Center Homepage (hero search bar `Ctrl+K`, 4 kartu kategori, artikel populer, alur kerja visual, pintasan onboarding, changelog SOP).
- `/panduan` — Indeks seluruh kategori dan artikel SOP.
- `/panduan/[kategori]/[slug]` — Halaman dokumentasi 3-kolom lengkap dengan `generateStaticParams` & `generateMetadata`.
- `/faq` — Pusat FAQ terstruktur dengan filter, pencarian cepat, dan accordion.
- `/onboarding` — Checklist onboarding mitra baru interaktif (`localStorage`).
- `/bantuan` — Form eskalasi CS dengan saran artikel otomatis sebelum pengiriman tiket.

## Fase 6 — Verifikasi & Deployment Git
- Jalankan `bun run format`.
- Jalankan `bun run typecheck`.
- Jalankan `bun run lint`.
- Jalankan `bun test`.
- Jalankan `bun run build`.
- Commit & push ke `origin master`.
