Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Knowledge Base / Wiki (Dokumentasi)
- **Bentuk:** Pusat panduan pengguna, FAQ terstruktur, dan SOP yang mudah dicari.
- **Alasan:** Mengurangi pertanyaan berulang ke Customer Service dan mempercepat onboarding mitra/pelanggan.
- **Cocok Untuk:** Bisnis waralaba/franchise (SOP mitra), distributor alat, produk digital.

## ⚠️ Constraints & Rules

- **Search-First UX:** Wajib menyediakan pencarian global instan (termasuk shortcut keyboard `Ctrl+K` / `Cmd+K`) yang menelusuri judul, isi panduan, SOP, dan FAQ dengan highlight kata kunci.
- Layout dokumentasi 3-kolom di desktop: Sidebar navigasi hirarki kategori/dokumen di kiri, konten panduan utama di tengah, dan Table of Contents ("Di halaman ini") yang mengikuti scroll di kanan.
- Wajib mendukung blok callout terstruktur (Tips, Perhatian, Peringatan), langkah bernomor (step-by-step SOP), checklist onboarding, serta widget feedback *"Apakah panduan ini membantu? (Ya / Tidak)"*.
- Sediakan jalur eskalasi ringan ke Customer Service / Tiket Bantuan hanya jika jawaban tidak ditemukan di panduan.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk struktur kategori dokumentasi, artikel panduan/SOP lengkap (step-by-step), daftar FAQ terstruktur, checklist onboarding mitra/pengguna baru, dan changelog/pembaruan SOP.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, prose & callout tokens)
  2. Buat shared components (`header`, `command-search-modal`, `docs-sidebar`, `toc-aside`, `callout-box`, `helpful-feedback`, dll)
  3. Buat halaman satu per satu (`/`, `/panduan/[kategori]/[slug]`, `/faq`, `/onboarding`, `/kontak-bantuan`)
  4. Polish: shortcut `Ctrl+K`, copy link heading, print SOP friendly, responsive check
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
