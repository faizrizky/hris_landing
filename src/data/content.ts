export const MARKET_STATS = [
  {
    value: '30%',
    label: 'gaji tahunan karyawan',
    detail: 'Estimasi kerugian rata-rata akibat salah merekrut (bad hire).',
    source: 'US Department of Labor',
  },
  {
    value: '26%',
    label: 'proyek HR Tech gagal',
    detail: 'Disebabkan UI/UX yang rumit sehingga tim enggan memakai sistem.',
    source: 'Survei PwC',
  },
  {
    value: '49%',
    label: 'kandidat menolak tawaran',
    detail: 'Akibat proses rekrutmen lambat dan komunikasi buruk (ghosting).',
    source: 'PwC HR Tech',
  },
  {
    value: 'UU PDP',
    label: 'No. 27 Tahun 2022',
    detail: 'Kewajiban menjaga privasi dan persetujuan data pribadi kandidat.',
    source: 'Regulasi Republik Indonesia',
  },
] as const

export const PERSONA_PAINS = [
  {
    role: 'HR Director & Recruiter',
    tag: 'Tsunami CV & Bias Format',
    problem:
      'Ratusan hingga ribuan CV masuk dari berbagai kanal. Penyortiran manual menyita jam kerja, sementara ATS lawas sering membuang kandidat bagus karena layout kreatif atau tertipu keyword stuffing.',
    solution:
      'Skoring deterministik 9 metrik yang transparan — HR langsung melihat alasan skor, kekurangan skill, dan tier rekomendasi tanpa halusinasi.',
    status: 'Tersedia',
  },
  {
    role: 'COO & Manajer Lapangan',
    tag: 'Fake GPS & Approval Macet',
    problem:
      'Lembur dan jam kerja lapangan bocor akibat titip absen atau lokasi palsu. Di sisi lain, persetujuan cuti dan koreksi absen menumpuk karena aplikasi lama terasa kaku.',
    solution:
      'Aplikasi mobile dengan verifikasi wajah, geofencing lokasi, antrean offline tanpa sinyal, serta alur approval berjenjang yang ringan dipakai harian.',
    status: 'Tersedia',
  },
  {
    role: 'CFO, VP IT & Legal',
    tag: 'Trauma Migrasi & Risiko Data',
    problem:
      'Banyak perusahaan menunda modernisasi HR karena takut proses rip-and-replace yang melumpuhkan operasional serta khawatir kebocoran data pribadi kandidat.',
    solution:
      'Mulai dari modul yang paling mendesak tanpa wajib ganti sistem lama di hari pertama. Data pilot dilindungi NDA/DPA dengan opsi hapus permanen bila tidak lanjut.',
    status: 'Tersedia',
  },
] as const

export const SCREENING_METRICS = [
  { name: 'Relevansi Skill', weight: '25%', note: 'Mencocokkan skill wajib dan pendukung dari deskripsi pekerjaan.' },
  { name: 'Relevansi Pengalaman', weight: '20%', note: 'Menilai durasi kerja dan kesesuaian posisi sebelumnya.' },
  { name: 'Kerapian Format (ATS)', weight: '10%', note: 'Mengevaluasi struktur dokumen agar mudah ditinjau HR.' },
  { name: 'Konsistensi Tanggal', weight: '10%', note: 'Mendeteksi celah atau tumpang tindih riwayat kerja.' },
  { name: 'Kelengkapan Informasi', weight: '10%', note: 'Memastikan kontak, pendidikan, dan pengalaman tercatat rapi.' },
  { name: 'Relevansi Pendidikan', weight: '10%', note: 'Menyelaraskan jenjang dan bidang studi dengan syarat lowongan.' },
  { name: 'Bahasa & Tata Tulis', weight: '5%', note: 'Memberi gambaran kerapian penulisan CV kandidat.' },
  { name: 'Pencapaian Terukur', weight: '5%', note: 'Menangkap angka dampak atau pencapaian konkret.' },
  { name: 'Sertifikasi Relevan', weight: '5%', note: 'Memberi nilai tambah untuk sertifikasi yang sesuai peran.' },
] as const

export const HRIS_PILLARS = [
  {
    title: 'Database Karyawan Terpusat',
    desc: 'Satu profil rapi untuk riwayat jabatan, kontrak, kontak darurat, dan dokumen penting.',
  },
  {
    title: 'Absensi Wajah & Geofencing',
    desc: 'Cegah titip absen dengan verifikasi wajah, batas radius kantor, dan mode antrean offline.',
  },
  {
    title: 'Cuti, Lembur & Approval Berjenjang',
    desc: 'Pengajuan mandiri dari HP dengan alur persetujuan atasan hingga HR yang tercatat rapi.',
  },
  {
    title: 'Shift & Jadwal Kerja Fleksibel',
    desc: 'Atur pola kerja kantor, hybrid, WFH, dinas luar, dan jadwal shift tanpa spreadsheet rumit.',
  },
  {
    title: 'Slip Gaji, PPh 21 & BPJS',
    desc: 'Ringkasan payroll HR siap dibagikan ke karyawan secara aman (fokus HR, bukan akuntansi penuh).',
  },
  {
    title: 'Hak Akses Berbasis Peran',
    desc: 'Pisahkan tampilan HR, manajer, dan karyawan agar setiap peran hanya melihat menu yang perlu.',
  },
] as const

export const ROADMAP_ITEMS = [
  {
    title: 'Actionable Feedback Email (Anti-Ghosting)',
    desc: 'Draf email penolakan otomatis berbasis gap skill agar kandidat tetap mendapat umpan balik membangun.',
    badge: 'Roadmap',
  },
  {
    title: 'Magic Link Approval (WhatsApp/Email)',
    desc: 'Persetujuan cuti & koreksi absen 1-klik bagi manajer tanpa harus membuka dashboard desktop.',
    badge: 'Roadmap',
  },
  {
    title: 'Universal CSV Mapper',
    desc: 'Pemetaan header ekspor-impor otomatis ke sistem HRIS lama Anda tanpa integrasi API rumit.',
    badge: 'Segera Hadir',
  },
  {
    title: 'Executive Intelligence (9-Box Grid & Turnover)',
    desc: 'Analitik talenta tingkat lanjut setelah data historis HRIS terkumpul.',
    badge: 'Roadmap',
  },
] as const

export const ATS_PRICING_PLANS = [
  {
    name: 'Pilot Uji Coba',
    price: 'Gratis',
    unit: '1 lowongan • 10–20 CV',
    highlight: false,
    desc: 'Buktikan akurasi SigiHR memakai CV asli Anda tanpa biaya dan tanpa migrasi sistem.',
    ctaLabel: 'Ajukan Pilot Gratis',
    ctaHref: '/demo?interest=pilot-ats',
    features: [
      'Screening 10–20 CV nyata',
      'Laporan skor 9 metrik & tier rekomendasi',
      'Contoh laporan Background Check (UU PDP)',
      'Perjanjian Mutual NDA & DPA',
      'Data dihapus permanen jika tidak lanjut',
    ],
  },
  {
    name: 'Starter',
    price: 'Early Access',
    unit: '100 CV / bulan • Unlimited lowongan',
    highlight: false,
    desc: 'Cocok untuk startup dan tim HR yang merekrut beberapa posisi niche per bulan.',
    ctaLabel: 'Tanya Harga Starter',
    ctaHref: '/demo?interest=ats-starter',
    features: [
      'Bebas dipakai untuk 10 lowongan × 10 CV atau 1 × 100 CV',
      'CV duplikat, kosong, & rusak tidak memotong kuota',
      'Skoring deterministik tanpa halusinasi',
      'Background Check opsional (add-on per kandidat)',
      'Dukungan onboarding tim awal',
    ],
  },
  {
    name: 'Growth',
    price: 'Early Access',
    unit: '500 CV / bulan • Unlimited lowongan',
    highlight: true,
    desc: 'Ideal untuk perusahaan berkembang yang rutin membuka posisi volume menengah hingga besar.',
    ctaLabel: 'Jadwalkan Demo Growth',
    ctaHref: '/demo?interest=ats-growth',
    features: [
      'Kuota gabungan 500 CV/bln untuk semua lowongan',
      'Template bobot penilaian per posisi',
      'Alur Consent UU PDP untuk Background Check',
      'Opsi Top-Up kuota musiman tanpa ganti paket',
      'Pendampingan prioritas dari tim produk',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    unit: '2.000+ CV / bulan & SLA khusus',
    highlight: false,
    desc: 'Untuk mass hiring, retail, BPO, dan organisasi besar yang butuh volume tinggi.',
    ctaLabel: 'Hubungi Tim SigiHR',
    ctaHref: '/demo?interest=suite-enterprise',
    features: [
      'Volume screening besar & custom rule',
      'Integrasi ke Core HRIS & Mobile SigiHR',
      'Skenario deployment & keamanan khusus',
      'Pelatihan tim rekruter & hiring manager',
      'SLA dukungan prioritas',
    ],
  },
] as const

export const HRIS_PRICING_PLANS = [
  {
    name: 'Basic',
    monthlyPerEmployee: 11900,
    highlight: false,
    desc: 'Untuk tim yang ingin lepas dari spreadsheet dan mesin absensi manual.',
    features: [
      'Database karyawan terpusat',
      'Absensi online, wajah & GPS offline',
      'Shift & jadwal kerja',
      'Pengajuan cuti & lembur',
      'Pengumuman perusahaan',
    ],
  },
  {
    name: 'Essential',
    monthlyPerEmployee: 19900,
    highlight: true,
    desc: 'Paket paling populer untuk operasional HR harian yang rapi dan terotomasi.',
    features: [
      'Semua fitur paket Basic',
      'Approval berjenjang atasan & HR',
      'Slip gaji online & ringkasan PPh 21 / BPJS',
      'Dokumen digital karyawan',
      'Akses penuh Aplikasi Mobile SigiHR',
    ],
  },
  {
    name: 'Suite (HRIS + Rekrutmen AI)',
    monthlyPerEmployee: 25000,
    highlight: false,
    desc: 'Ekosistem lengkap dari rekrutmen kandidat hingga pengelolaan karyawan aktif.',
    features: [
      'Semua fitur paket Essential',
      'Modul penilaian kinerja karyawan',
      'Bundling kuota Resume Screening & BGC',
      'Alur 1-ekosistem: Kandidat → Karyawan',
      'Prioritas onboarding & pendampingan',
    ],
  },
] as const

export const HOME_FAQS = [
  {
    q: 'Apakah perusahaan harus langsung mengganti sistem HRIS lama?',
    a: 'Tidak. SigiHR dirancang dengan pendekatan tanpa migrasi paksa (zero rip-and-replace). Anda dapat mulai dari modul Rekrutmen AI (Resume Screening & Background Check) atau Absensi Mobile saja, lalu menyambungkan ke Core HRIS ketika tim sudah siap.',
  },
  {
    q: 'Mengapa harga Rekrutmen AI memakai kuota CV, bukan per lowongan?',
    a: 'Agar adil untuk semua jenis posisi. Lowongan spesialis kadang hanya menerima 10 CV, sedangkan posisi Customer Service bisa menerima 1.000 CV. Dengan kuota CV bulanan gabungan (unlimited lowongan aktif), Anda membayar sesuai kandidat yang benar-benar diproses — dan CV duplikat atau file rusak tidak memotong kuota.',
  },
  {
    q: 'Apakah Background Check & analisis sentimen legal menurut UU PDP?',
    a: 'Proses Background Check di SigiHR dirancang berbasis persetujuan kandidat (consent link UU PDP No. 27 Tahun 2022). Temuan kata kunci hanya berfungsi sebagai indikasi awal dan wajib diverifikasi oleh manusia (HR), bukan menjadi penolakan otomatis.',
  },
  {
    q: 'Bagaimana keamanan data 10–20 CV selama Pilot Gratis?',
    a: 'Sebelum mengirimkan CV uji, kedua pihak dapat menandatangani perjanjian Mutual NDA & DPA sederhana. Jika setelah pilot perusahaan memutuskan tidak berlangganan, seluruh data CV uji akan dihapus permanen (hard delete).',
  },
  {
    q: 'Apakah SigiHR mencakup modul akuntansi atau ERP finance penuh?',
    a: 'Tidak. SigiHR fokus pada kebutuhan HR: Rekrutmen (ATS & Background Check), operasional HRIS harian, slip gaji HR (ringkasan PPh 21 & BPJS), dan aplikasi mobile karyawan — agar antarmuka tetap sederhana bagi tim HR non-IT.',
  },
  {
    q: 'Bagaimana cara mencoba Pilot Gratis 10–20 CV?',
    a: 'Cukup klik tombol Jadwalkan Demo & Pilot Gratis atau hubungi WhatsApp kami. Setelah sesi singkat 20 menit untuk memahami kriteria lowongan, Anda dapat mengirimkan 10–20 CV uji untuk melihat laporan skor dan rekomendasinya.',
  },
] as const
