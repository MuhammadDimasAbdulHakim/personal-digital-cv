# Personal Digital CV — Muhammad Dimas Abdul Hakim

Website **Personal Digital CV** yang dibuat untuk memenuhi tugas mata kuliah **Manajemen Jaringan Telekomunikasi** menggunakan metode **Vibe Coding (AI-Assisted Development)** dengan **Google Antigravity**.

## Deskripsi Proyek
Website ini menampilkan identitas digital dan portofolio profesional **Muhammad Dimas Abdul Hakim** (Mahasiswa D4 Teknik Telekomunikasi, Politeknik Negeri Semarang) dengan tema **Fresh Dark Emerald Telecom & Aviation CNS**.

### Bagian Konten Website
1. **Personal Profile** — Nama lengkap, foto profil, status akademik, tombol aksi cepat, dan ringkasan pencapaian.
2. **About Me** — Minat, karakter, tujuan karier, dan tiga pilar keahlian utama (Wireless & RF, Cellular Planning, Computer Networking).
3. **Education** — Riwayat pendidikan di Politeknik Negeri Semarang (D4 Teknik Telekomunikasi, 2023–2027).
4. **Skills** — Kemampuan teknis (*Pathloss 5, CST Studio Suite, Atoll, TEMS Investigation, Cisco Packet Tracer, Microsoft Office*) dan nonteknis (*Manajemen Waktu, Kerjasama Tim, Kepemimpinan, Komunikasi*) dengan filter interaktif.
5. **Experience** — Pengalaman Magang Industri 6 bulan di Perum LPPNPI (AirNav Indonesia) Cabang Semarang Divisi Teknik Telekomunikasi (CNS) serta Anggota Aktif UKM PCC (2024–2025).
6. **Projects** — 8 proyek unggulan di bidang transmisi microwave, antena mikrostrip, perencanaan seluler 4G, drive test jaringan, perancangan jaringan komputer kampus (Cisco Packet Tracer), Smart Fan Cooling System (IoT & Web), Splicing Fiber Optik / OTDR / Simulasi FTTH (OptiSystem), serta Perancangan & Fabrikasi PCB (ExpressPCB & EasyEDA), lengkap dengan thumbnail gambar, filter kategori, serta modal galeri & detail teknis.
7. **Certificates** — Daftar 5 sertifikasi kompetensi (CCNA ENSA, CCNA SRWE, NDG Linux Unhatched, CCNA ITN, Operating Systems Basics) lengkap dengan gambar sertifikat.
8. **Contact** — Informasi kontak profesional yang aman dipublikasikan, tombol salin email, tautan media sosial, serta formulir pesan cepat.

## Teknologi yang Digunakan
- **HTML5** — Struktur halaman semantik dan SEO dasar.
- **CSS3** — Layout responsif (Grid & Flexbox), efek glassmorphism, mode gelap/terang (*Dark/Light Theme Toggle*), dan dukungan cetak PDF (`@media print`).
- **JavaScript (Modern ES6+)** — Animasi latar belakang topologi jaringan (*HTML5 Canvas*), filter interaktif *Skills* & *Projects*, modal detail proyek, *IntersectionObserver* untuk animasi scroll, dan fitur salin email.
- **Google Fonts** — *Plus Jakarta Sans* dan *JetBrains Mono*.
- **Hosting & Version Control** — GitHub (Public Repository) & Vercel.

## Struktur Direktori
```text
personal-digital-cv/
├── index.html          # Halaman utama CV
├── css/
│   └── style.css       # Styling responsif, tema dark/light, dan print CSS
├── js/
│   └── main.js         # Interaktivitas, filter, modal, dan animasi canvas
├── assets/
│   └── profile.jpeg    # Foto profil
├── .gitignore
└── README.md
```

## Cara Menjalankan Secara Lokal
1. Clone repository ini:
   ```bash
   git clone https://github.com/MuhammadDimasAbdulHakim/personal-digital-cv.git
   ```
2. Buka folder proyek dan jalankan `index.html` langsung di browser, atau gunakan live server lokal (misalnya `npx serve .` atau VS Code Live Server).
