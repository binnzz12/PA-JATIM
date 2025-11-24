# Project Akhirat

Platform berita dan jadwal kegiatan dengan tema futuristik menggunakan warna cyan neon dan background gelap.

## Fitur Utama

### 1. Manajemen Berita
- Tambah berita baru dengan judul, kategori, deskripsi, dan gambar
- Lihat daftar semua berita dengan filter kategori
- Detail berita lengkap dengan fitur "Baca Selengkapnya"
- Hapus berita dari admin panel

### 2. Manajemen Jadwal Kegiatan
- Tambah jadwal dengan tanggal, jam mulai/selesai, lokasi, dan foto poster
- Lihat daftar jadwal terurut berdasarkan tanggal
- Detail jadwal lengkap dengan informasi waktu dan lokasi
- Hapus jadwal dari admin panel

### 3. Admin Panel
- Dashboard terpusat untuk mengelola berita dan jadwal
- Tab switching antara kelola berita dan kelola jadwal
- Form input yang user-friendly dengan validasi
- Daftar item dengan aksi lihat dan hapus

## Struktur Halaman

- `index.html` - Halaman utama dengan berita terbaru
- `news.html` - Daftar semua berita
- `news-detail.html` - Detail berita lengkap
- `schedule.html` - Daftar jadwal kegiatan
- `schedule-detail.html` - Detail jadwal lengkap
- `admin.html` - Panel admin untuk kelola berita dan jadwal

## Database

Menggunakan Trickle Database dengan 2 tabel:
- `news` - Menyimpan data berita
- `schedule` - Menyimpan data jadwal kegiatan

## Tema Desain

- Primary Color: #00D9FF (Cyan Neon)
- Background: #0A0E27 (Dark Blue)
- Accent: #1E40AF (Blue)
- Text: White dan Gray

## Teknologi

- React 18
- TailwindCSS
- Lucide Icons
- Trickle Database