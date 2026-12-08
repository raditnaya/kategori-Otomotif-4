# AutoRent - Platform Rental & Sewa Kendaraan

AutoRent adalah platform web *multipage* modern yang dirancang untuk penyediaan layanan sewa kendaraan (mobil) harian, bulanan, lepas kunci (*self-drive*), maupun dengan pengemudi (*with driver*). Platform ini hadir dengan tampilan responsif, filter katalog interaktif, kalkulator estimasi biaya *real-time*, serta peta lokasi pool utama.

---

## 🚀 Fitur Utama

- **Multipage Navigasi**: Terdiri dari 5 halaman terpisah yang terintegrasi secara modular.
  - **Beranda (`index.html`)**: Menampilkan *Hero Section*, daftar armada unggulan, keunggulan layanan, dan testimoni pelanggan.
  - **Katalog Armada (`armada.html`)**: Direktori kendaraan interaktif dengan filter berdasarkan kategori (City Car, MPV, SUV, Luxury), tipe transmisi, dan opsi sewa.
  - **Syarat & Ketentuan (`syarat.html`)**: Rincian dokumen lepas kunci, aturan layanan *driver*, serta kebijakan pembatalan & denda overtime.
  - **Reservasi Interaktif (`reservasi.html`)**: Formulir pemesanan 4 langkah yang dilengkapi kalkulator estimasi biaya *real-time*.
  - **Kontak & Lokasi (`kontak.html`)**: Peta interaktif Google Maps untuk Pool Utama, *Emergency Call* 24/7, form pesan, dan FAQ *Accordion*.
- **Kalkulator Biaya Real-time**: Menghitung otomatis total biaya berdasarkan durasi sewa, tipe sewa (+driver), dan biaya pengantaran/penjemputan.
- **Sistem Notifikasi Toast**: Notifikasi responsif berbasis JavaScript murni saat penyaringan katalog atau pengiriman formulir.
- **Fully Responsive**: Didesain fleksibel untuk perangkat seluler (*mobile*), tablet, dan desktop.

---

## 🎨 Skema Warna

- **Deep Navy**: `#1e3a8a` (Warna Utama / Navbar / Header)
- **Accent Amber**: `#f59e0b` (Warna Aksen / Tombol CTA)
- **Dark Slate**: `#0f172a` (Teks Utama & Footer)
- **Light Gray**: `#f8fafc` (Latar Belakang / Seksi Alternatif)

---

## 📁 Struktur File

```text
.
├── index.html        # Halaman Utama / Beranda
├── armada.html       # Halaman Katalog & Filter Armada
├── syarat.html       # Halaman Syarat & Ketentuan Sewa
├── reservasi.html    # Halaman Form Pemesanan & Kalkulator Biaya
├── kontak.html       # Halaman Kontak, Peta Lokasi, & FAQ
├── style.css         # Berkas Styling Utama (CSS3 / Flexbox / Grid)
└── main.js           # Berkas Logika Interaktif & Kalkulator (Vanilla JS)