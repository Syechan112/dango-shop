# Folder Aset Publik & Dokumentasi Lingkungan

Direktori ini menyimpan aset statis (gambar, ikon) untuk aplikasi Maison Dango. Semua file di dalam folder `public/` dapat diakses langsung oleh browser menggunakan path absolut tanpa perlu proses import di React.

## Struktur Direktori

```text
public/
└── images/
    ├── products/   # Foto menu dango, matcha, artisan treats, dll.
    ├── qris/       # Gambar kode QRIS fisik milik toko
    └── store/      # Logo toko, banner, dan aset branding lainnya
```

## Cara Penggunaan Aset di Aplikasi

Gunakan path absolut yang berawalan `/...` sesuai lokasi file di `public/`:

| File Fisik                            | Path di Kode / Mock Data            |
| ------------------------------------- | ----------------------------------- |
| `public/images/products/mitarashi.jpg`   | `"/images/products/mitarashi.jpg"`   |
| `public/images/qris/qris-toko.png`       | `"/images/qris/qris-toko.png"`       |
| `public/images/store/logo.png`           | `"/images/store/logo.png"`           |

Rekomendasi format:
- Gunakan `.webp` atau `.jpg` yang sudah dikompresi untuk foto produk (target < 200 KB).
- Gunakan `.png` transparan untuk logo dan aset QRIS.

---

## Konfigurasi Lingkungan (Environment)

Aplikasi mendukung penyimpanan data via **Supabase** (PostgreSQL, Auth, Storage). Jika tidak dikonfigurasi, aplikasi otomatis fallback ke penyimpanan lokal (localStorage + mock data).

### Deteksi Konfigurasi

Logika pembacaan ada di `src/lib/supabase.ts`:
- Jika `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` terisi & valid, client Supabase aktif.
- Jika kosong, `isSupabaseConfigured` bernilai `false` dan seluruh operasi data memakai fallback lokal.
