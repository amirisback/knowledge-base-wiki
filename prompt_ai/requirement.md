## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh SOP mitra bisnis waralaba/franchise, panduan distributor alat, atau pusat bantuan produk digital)
- **Jenis Website:** Knowledge Base / Wiki (Dokumentasi)
- **Bentuk:** Pusat panduan pengguna, FAQ terstruktur, dan SOP yang mudah dicari.
- **Alasan:** Mengurangi pertanyaan berulang ke Customer Service dan mempercepat onboarding mitra/pelanggan.
- **Cocok Untuk:** Bisnis waralaba/franchise (SOP mitra), distributor alat, produk digital.
- **Objective:** Membangun portal Knowledge Base / Wiki dokumentasi yang sangat mudah dicari untuk menyimpan panduan pengguna, SOP operasional, checklist onboarding, dan FAQ terstruktur guna mengurangi beban Customer Service.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Mitra waralaba baru, teknisi/pengguna alat, pelanggan produk digital, serta staf internal yang membutuhkan referensi SOP cepat.
- **Tujuan Bisnis:** Mengurangi volume pertanyaan berulang ke tim Customer Service dan mempercepat proses onboarding mitra atau pelanggan secara mandiri (self-service).

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Help Center Homepage** (`/`) — Hero search bar besar (dengan pemicu shortcut `Ctrl+K`), kartu kategori utama panduan & SOP, artikel paling sering dicari, dan pintasan panduan onboarding cepat.
2. **Halaman Panduan & SOP** (`/panduan/[kategori]/[slug]`) — Layout dokumentasi 3-kolom (sidebar navigasi dokumen, isi panduan terstruktur dengan callout & langkah bernomor, Table of Contents di kanan), tanggal terakhir diperbarui, tombol cetak SOP, navigasi Sebelumnya/Berikutnya, dan widget feedback "Apakah ini membantu?".
3. **Pusat FAQ Terstruktur** (`/faq`) — Kumpulan pertanyaan yang paling sering diajukan dikelompokkan per topik dengan filter kategori, pencarian cepat, dan accordion.
4. **Checklist Onboarding** (`/onboarding`) — Panduan interaktif langkah awal untuk mitra/pengguna baru dengan checkbox progres yang tersimpan di `localStorage`.
5. **Eskalasi Bantuan CS** (`/bantuan`) — Form kontak/tiket bantuan sebagai opsi terakhir setelah pengguna menyarankan artikel terkait yang relevan.

### Fitur Utama
- [ ] Pencarian instan global (`Ctrl+K` / `Cmd+K`) lintas panduan, SOP, dan FAQ dengan highlight hasil
- [ ] Navigasi sidebar hirarki dokumen + Breadcrumb + Table of Contents otomatis per artikel
- [ ] Komponen dokumentasi kaya (langkah bernomor, blok Info/Tips/Peringatan, tabel spesifikasi, tombol salin tautan sub-judul)
- [ ] Checklist onboarding interaktif yang menyimpan progres di `localStorage`
- [ ] Widget feedback *"Apakah panduan ini membantu?"* dengan pelacakan status respons
- [ ] Mode cetak (print-friendly) untuk dokumen SOP fisik

### Desain & UI

- **Style:** Clean Technical Docs / Modern Help Center — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Netral sangat bersih dengan hierarki kontras tinggi untuk teks, callout, dan navigasi aktif — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) untuk keterbacaan dokumentasi maksimal
- **Layout:** Mobile-first, responsive (drawer sidebar di mobile, 3-kolom di desktop)
- **Dark Mode:** Wajib support

### Referensi Web
- Portal dokumentasi & help center modern (gaya Fumadocs, GitBook, Notion Help Center, atau Stripe Docs) yang cepat dicari dan terstruktur rapi.
