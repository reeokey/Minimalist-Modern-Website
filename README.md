# Minimalist-Modern-Website
# revaldiokey.

> Ide punya ruang untuk bertumbuh.

Landing page satu halaman berbahasa Indonesia sebagai ruang digital untuk ide, karya, dan inovasi. Dibuat dengan HTML, CSS, dan JavaScript murni, tanpa framework dan tanpa proses build.

## Fitur

- Header melayang dengan efek kaca buram yang berubah saat digulir
- Menu aktif otomatis sesuai section yang sedang dilihat
- Menu mobile yang tertutup lewat tautan, klik di luar, atau tombol Escape
- Hero dengan orbit berputar dan logo yang berubah bentuk
- Responsif untuk desktop, tablet, dan ponsel
- Mendukung `prefers-reduced-motion` dan atribut ARIA

## Struktur Proyek

```
.
├── index.html   # Struktur dan isi halaman
├── style.css    # Tampilan, animasi, responsif
├── script.js    # Interaksi navigasi
└── README.md
```

## Cara Menjalankan

Buka `index.html` di browser. Atau jalankan server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`. Koneksi internet diperlukan untuk memuat Google Fonts.

## Section Halaman

| Section | ID | Isi |
|---|---|---|
| Beranda | `#beranda` | Judul utama dan tombol aksi |
| Tentang | `#tentang` | Arah dan prinsip desain |
| Karya | `#karya` | Tiga kartu proyek |
| Layanan | `#layanan` | Daftar layanan |
| Kontak | `#kontak` | Ajakan menghubungi lewat email |

## Tema

| Warna | Kode |
|---|---|
| Navy | `#071B3A` |
| Deep | `#041126` |
| Blue | `#1769FF` |
| Sky | `#9BCBFF` |
| Ice | `#F2F7FF` |

Font: **Manrope** (utama), **Playfair Display** (aksen), dan **DM Mono** (label).

## Kustomisasi

- **Warna:** ubah variabel di `:root` pada `style.css`. Sebagian warna ditulis langsung di aturan CSS, jadi cari juga kode warnanya.
- **Karya:** ganti isi `.work-card` di `index.html`.
- **Email:** ganti `halo@revaldiokey.com` pada section Kontak.

## Rencana Pengembangan

- [ ] Menambahkan proyek asli dan tautannya
- [ ] Menambahkan halaman atau detail layanan
- [ ] Menaikkan kontras label section Karya

## Lisensi

Hak Cipta © 2026 Revaldiokey. Semua hak dilindungi. Dilarang menyalin, mengubah, menyebarkan, atau memakai untuk tujuan komersial tanpa izin tertulis. Font dari Google Fonts berlisensi SIL Open Font License.
