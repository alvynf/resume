# Spesifikasi Website Portofolio — alviyanto.utdi.me

## 1. Identitas & Persona
- **Domain:** `https://alviyanto.utdi.me/`
- **Brand / Logo Navbar:** `alvynf`
- **Nama Utama (Hero):** Alviyanto Nur Fajri
- **Tagline:** Informatics Student at UTDI • Network & Software Enthusiast
- **Gaya Komunikasi:** Langsung, jujur, dan profesional sesuai kemampuan serta pengalaman nyata.

## 2. Sistem Visual (UI)
- **Palet Warna:** Hitam / Charcoal Gelap (`#111111`–`#1A1A1A` sebagai background & surface kartu) dipadukan dengan aksen Kuning Emas (untuk tombol utama, highlight teks, dan garis aksen).
- **Latar Belakang:** Polos bersih agar fokus visual tertuju pada konten dan tipografi.
- **Tipografi:** Inter / Poppins untuk teks utama dan JetBrains Mono untuk label teknis kecil.
- **Akses Awal:** Langsung menampilkan Hero Section tanpa halaman penghalang atau pop-up pembuka.

## 3. Tata Letak & Responsivitas (Mobile-First)
- **Aturan Dasar:** `box-sizing: border-box`, `overflow-x: hidden`, seluruh gambar menggunakan `max-width: 100%; height: auto;`, dan area tekan tombol di layar sentuh minimal `44px`.
- **Breakpoint:**
  - **Mobile (`< 640px`, target 360px–430px):** Layout 1 kolom vertikal, padding samping `16px–20px`, navigasi menggunakan menu hamburger, ukuran judul menggunakan `clamp()`, dan jendela pratinjau sertifikat memiliki lebar `92%` layar.
  - **Tablet (`640px – 1024px`):** Transisi ke 2 kolom.
  - **Desktop (`> 1024px`):** Lebar konten dibatasi `max-width: 1080px`–`1120px` di tengah layar (`margin: 0 auto`).

## 4. Struktur Halaman (Single-Page Scroll)

### A. Header & Navbar
- Sisi kiri: Logo teks `alvynf`.
- Sisi kanan: 5 menu navigasi (`Beranda`, `Tentang`, `Proyek`, `Pengalaman`, `Kontak`).

### B. Hero Section
- **Desktop:** 2 kolom sejajar — teks perkenalan & tombol aksi di kiri, foto asli di kanan.
- **Mobile:** 1 kolom menumpuk vertikal.
- **Visual Utama:** Foto asli bergaya santai dan rapi dengan bingkai membulat serta aksen garis kuning tipis.
- **Tombol Aksi (CTA):** `Lihat Proyek` dan `GitHub (@alvynf)`.

### C. Tentang & Keahlian (About & Skills)
- **Profil Singkat:** Lulusan Teknik Komputer dan Jaringan (TKJ) SMKN 1 Gantiwarno dengan pengalaman praktik kerja lapangan di PT. Searas Citra Terabit, saat ini menempuh studi S1 Informatika di Universitas Teknologi Digital Indonesia (UTDI).
- **Kelompok Keahlian:**
  - *Networking:* Cisco IOS, MikroTik, VLSM/Subnetting, DHCP & LAN, Fiber Optic Splicing, Cisco Packet Tracer.
  - *Programming & Tools:* Java (JDK), Flowgorithm, HTML & CSS, Git & GitHub, VS Code.

### D. Proyek & Studi Kasus (Projects)
1. **Teknisi Lapangan — PT. Searas Citra Terabit (PKL):** Penarikan dan penyambungan (*splicing*) kabel fiber optic, instalasi modem, konfigurasi LAN, serta *troubleshooting* jaringan.
2. **Simulasi Topologi & DHCP Server:** Konfigurasi topologi jaringan pada Cisco Packet Tracer beserta implementasi layanan DHCP.
3. **Kalkulasi Matriks & CLI Tools (Java):** Implementasi algoritma perkalian matriks di Java untuk studi kasus harga tiket bioskop serta kumpulan latihan logika di GitHub.

### E. Pengalaman & Sertifikasi (Experience & Achievements)
- **Pengalaman Kerja / PKL:**
  - *Teknisi Lapangan (PKL) — PT. Searas Citra Terabit* (Des 2025 – Mar 2026): Penarikan dan *splicing* fiber optic, instalasi modem, konfigurasi LAN, serta *troubleshooting*.
- **Pengalaman Organisasi (SMK):**
  - *Sekbid Kewirausahaan OSIS* (2 Periode): Mengkoordinasikan program kewirausahaan sekolah, pengelolaan modal, dan pelaksanaan bazar tahunan.
  - *Sekretaris Dewan Ambalan Pramuka*: Mengelola administrasi surat-menyurat, arsip, proposal kegiatan, serta laporan pertanggungjawaban (LPJ).
- **Arsip Sertifikat (Animasi Buka Folder):**
  - **Folder 1 — Juara 3 LKS IT Network System Administration Kab. Klaten (2025):** Menampilkan animasi berkas keluar dari folder dengan gambar scan sertifikat asli dan opsi perbesar (*zoom*).
  - **Folder 2 — Sertifikat OSIS (Sekbid Kewirausahaan):** Menampilkan gambar scan sertifikat asli dan opsi *zoom*.
  - **Folder 3 — Sertifikat Dewan Ambalan Pramuka (Sekretaris):** Menampilkan gambar scan sertifikat asli dan opsi *zoom*.
  - **Folder 4 — Sertifikat PKL PT. Searas Citra Terabit:** Menampilkan deskripsi pelaksanaan magang dengan status *Menunggu Penerbitan*.

### F. Kontak & Footer
- **Saluran Kontak:** GitHub (`alvynf`), LinkedIn, dan Instagram.
- **Footer:** `© 2026 Alviyanto Nur Fajri • alviyanto.utdi.me` beserta tautan `Kembali ke atas`.
