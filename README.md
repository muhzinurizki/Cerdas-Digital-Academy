# 🎓 CerdasDigital Academy - Management System

<div align="center">

![Laravel](https://img.shields.io/badge/Laravel-12-red?style=for-the-badge&logo=laravel)
![React](https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-38B2AC?style=for-the-badge&logo=tailwind-css)
![License](https://img.shields.io/badge/License-Proprietary-red?style=for-the-badge)

**Platform E-Learning Modern Terintegrasi**

[Fitur](#-fitur-utama-mvp) • [Instalasi](#-instalasi) • [Struktur](#-struktur-proyek) • [Kontribusi](#-kontribusi)

</div>

---

## 📖 Tentang Proyek

**CerdasDigital Academy** adalah solusi *Learning Management System* (LMS) berbasis web yang dirancang untuk mengotomatisasi manajemen pendidikan. Sistem ini menggantikan proses manual pendaftaran dan pembelajaran menjadi alur yang terpusat, efisien, dan terukur.

Dibangun dengan arsitektur **Monolith** menggunakan Laravel 12 dan React (Inertia.js), sistem ini memberikan pengalaman pengguna (UX) yang cepat seperti *Single Page Application* (SPA) tanpa kompleksitas API terpisah.

## 🛡️ Pemberitahuan Penting (Disclaimer)

> ⚠️ **PERHATIAN: Hak Cipta & Penggunaan Aset**
>
> 1.  **Kode Sumber Tidak Dapat Dikloning (No Clone):** Repositori ini bersifat privat dan proprietary. Segala bentuk penyalinan, kloning (cloning), atau *forking* tanpa izin tertulis dari pemilik proyek adalah **DILARANG KERAS**.
> 2.  **Bukan Untuk Dijual (Not for Resale):** Aset perangkat lunak ini adalah properti eksklusif dari **CerdasDigital Academy**. Dilarang menjual, mendistribusikan ulang, atau mengkomersialkan kode ini, baik sebagian maupun keseluruhan, dengan alasan apa pun.
> 3.  **Penggunaan Internal:** Penggunaan sistem ini dibatasi hanya untuk keperluan internal operasional CerdasDigital Academy dan pihak yang telah mendapatkan lisensi resmi.

Pelanggaran terhadap ketentuan di atas akan dikenai sanksi sesuai dengan hukum Hak Cipta yang berlaku.

---

## 🚀 Tech Stack

| Komponen | Teknologi | Versi | Deskripsi |
| :--- | :--- | :--- | :--- |
| **Backend** | Laravel | ^12.0 | Framework PHP utama |
| **Frontend** | React | ^18.0 | Library UI |
| **Bridge** | Inertia.js | ^1.0 | Penghubung Laravel & React tanpa API |
| **Styling** | Tailwind CSS | ^3.4 | Utility-first CSS framework |
| **Icons** | Lucide React | ^0.344.0 | Icon library modern & ringan |
| **Database** | MySQL / PostgreSQL | 8.0+ | Penyimpanan data relasional |
| **State** | React Context / Zustand | Latest | Manajemen state global |

---

## ✨ Fitur Utama (MVP)

Sistem dirancang dengan fitur-fitur esensial untuk mendukung operasional akademi:

- [x] **Landing Page Premium:** Desain responsif, modular, dan interaktif dengan animasi halus.
- [ ] **Multi-Role Authentication (RBAC):** Manajemen akses terpisah untuk Admin, Instruktur, dan Siswa.
- [ ] **Learning Management System (LMS):** Pemutar video terproteksi, progress tracking, dan materi PDF.
- [ ] **Payment Gateway Integration:** Otomatisasi pembayaran kursus via Midtrans/Xendit.
- [ ] **Sertifikat Digital:** Generate sertifikat otomatis setelah penyelesaian kursus.
- [ ] **Analytics Dashboard:** Laporan penjualan, data siswa, dan performa instruktur.

---

## 🛠️ Persyaratan Sistem

Sebelum melakukan instalasi, pastikan lingkungan development Anda telah memenuhi persyaratan berikut:

- **PHP:** >= 8.2
- **Composer:** >= 2.x
- **Node.js:** >= 18.x
- **NPM:** >= 9.x
- **Database:** MySQL 8.0+ atau PostgreSQL 13+

---

## 📦 Instalasi

Karena kode sumber dilindungi, proses instalasi dilakukan secara manual. Berikut langkah-langkah untuk menyiapkan environment lokal:

1.  **Salin kode sumber:**
    *Unduh file zip proyek dari sumber resmi atau transfer langsung dari tim IT.*

2.  **Instal dependensi Backend:**
    Buka terminal di root folder proyek, jalankan:
    ```bash
    composer install --optimize-autoloader --no-dev
    ```

3.  **Instal dependensi Frontend:**
    ```bash
    npm install
    ```

4.  **Konfigurasi Environment:**
    Salin file template environment dan sesuaikan kredensial database Anda:
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```
    *Pastikan mengisi `APP_URL`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` di file `.env`.*

5.  **Migrasi Database & Seeding:**
    Jalankan perintah berikut untuk membuat struktur tabel dan data awal:
    ```bash
    php artisan migrate --seed
    ```

6.  **Jalankan Server:**
    Buka dua terminal terpisah untuk menjalankan backend dan frontend development server:
    
    *Terminal 1 (Backend):*
    ```bash
    php artisan serve
    ```
    
    *Terminal 2 (Frontend Assets):*
    ```bash
    npm run dev
    ```

    Akses aplikasi di `http://localhost:8000`.

---

## 📁 Struktur Proyek

Organisasi folder distrukturisasi untuk memudahkan skalabilitas dan pemeliharaan:

```
cerdas-digital-academy/
├── app/                    # Core Laravel (Models, Controllers, etc)
├── database/               # Migrations & Seeders
├── resources/
│   ├── css/                # Tailwind entry point
│   ├── js/
│   │   ├── Components/     # Reusable React Components
│   │   │   ├── Landing/    # Modular Landing Page (Hero, Navbar, etc)
│   │   │   ├── Dashboard/  # Dashboard Admin & Siswa
│   │   │   └── Shared/     # Global Components (Layouts, Forms)
│   │   ├── Pages/          # Inertia Pages
│   │   └── app.tsx         # React Entry Point
│   └── views/              # Blade Templates (Root)
├── routes/                 # Web & API Routes
└── public/                 # Public Assets
```

---

## 📈 Roadmap Pengembangan

Rencana pengembangan untuk menuju **Versi 1.0 Stable**:

- [ ] **Q1 2024:** Finalisasi skema database dan relasi antar entitas.
- [ ] **Q1 2024:** Implementasi Payment Gateway (Midtrans) untuk checkout kursus.
- [ ] **Q2 2024:** Pengembangan fitur *Live Class* menggunakan WebRTC.
- [ ] **Q2 2024:** Sistem notifikasi real-time (Email & In-App Notification).
- [ ] **Q3 2024:** Mobile App (React Native) untuk akses siswa via smartphone.

---

## 🤝 Kontribusi

Karena ini adalah proyek proprietari, kami **tidak menerima** kontribusi publik (Pull Request) dari luar tim pengembang internal.

Jika Anda menemukan *bug* atau memiliki saran fitur, silakan hubungi tim internal IT melalui kanal resmi perusahaan.

---

## 📄 Lisensi

**© 2024 CerdasDigital Academy. All Rights Reserved.**

Kode sumber, desain antarmuka, dan aset digital dalam repositori ini dilindungi undang-undang Hak Cipta. Penggunaan tanpa izin tertulis adalah tindakan ilegal.

<div align="center">
  <sub>Dibuat dengan ❤️ oleh Tim NusaKode Labs - Muhzinur Rizki</sub>
</div>
