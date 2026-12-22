# Branch `feat/sigi-landing-redesign` — SigiHR Multi-Product Landing Page

Branch ini menyatukan redesain landing page **SigiHR** (3 produk: **Sigi ATS**, **Sigi HR**, **Sigi Mobile**),
animasi muncul (`RevealObserver`, `ScrollProgressBar`, `.anim-float`, marquee 23 fitur Sigi HR),
komponen FE, aset screenshot asli, logo asli Sigi, serta integrasi BE (`POST /api/contact` & `POST /api/revalidate`)
**tanpa menghapus** `src/app/studio/`, `src/lib/cms/`, atau `src/lib/studio/` dari `main`.

## Yang Ditambahkan / Diperbarui
- **Aset (`public/`):** `sigi-mark.png`, `favicon.png`, `llms.txt`, dan 5 screenshot asli di `public/screenshots/`.
- **Komponen FE & Animasi (`src/components/`):** `navbar.tsx`, `footer.tsx`, `brand-logo.tsx`, `hero-showcase.tsx`, `sigi-ats-story.tsx`, `ats-case-visual.tsx`, `pricing-estimator.tsx` (diskon volume interaktif >100 karyawan), `faq-accordion.tsx`, `demo-form.tsx`, `reveal-observer.tsx`, `scroll-progress.tsx`, `json-ld.tsx`.
- **Integrasi BE (`src/app/api/`):**
  - `POST /api/contact`: validasi Zod (`contactSchema`), rate limit, anti-spam honeypot + waktu isi, forward ke `hris-cms` jika `CMS_URL` & `CMS_CONTACT_API_KEY` diisi, serta fallback mulus ke WhatsApp (`mode: "whatsapp"`).
  - `POST /api/revalidate`: webhook revalidasi cache Next.js menggunakan `REVALIDATE_SECRET` dan `safeEqual`.
- **Halaman SigiHR (`sigi-redesign-app/`):** Disimpan terpisah agar tidak bentrok dengan catch-all `src/app/(frontend)/(site)/[[...slug]]/page.tsx` saat review. Berisi `/`, `/rekrutmen`, `/hris`, `/mobile-app`, `/harga`, `/demo`, `/privasi`, `/syarat-ketentuan`, `/tools`, `sitemap.ts`, `robots.ts`, `globals.css`, dan `layout.tsx`.
- **Perbaikan Kalkulator (`src/features/tools/calculators/`):**
  - `calculate-overtime.ts`: teks catatan dinamis sesuai hari kerja vs hari libur.
  - `calculate-severance.ts`: menambahkan opsi pengali `2 kali (pekerja meninggal dunia)` & penjelasan alasan PHK.
