# Folder Gambar Publik (Static Assets)

Folder ini digunakan untuk menaruh aset gambar lokal Anda. Semua file di dalam folder `public/` dapat diakses langsung oleh browser tanpa perlu proses import di React.

## Struktur Direktori:
```text
public/
└── images/
    ├── products/   # Taruh foto menu dango, matcha, desserts, dll.
    ├── qris/       # Taruh gambar barcode QRIS toko Anda
    └── store/      # Taruh logo toko, banner toko, dll.
```

## Cara Penggunaan di Aplikasi:
Cukup gunakan path absolut yang berawalan `/images/...`:

Contoh:
- Jika Anda menaruh file `public/images/products/mitarashi.jpg`
  - Di form/input produk atau mock data, masukkan URL:  
    `"/images/products/mitarashi.jpg"`
- Jika Anda menaruh file `public/images/qris/qris-toko.png`
  - Di pengaturan QRIS seller, masukkan URL:  
    `"/images/qris/qris-toko.png"`
- Jika Anda menaruh logo di `public/images/store/logo.png`
  - Di pengaturan toko, masukkan URL:  
    `"/images/store/logo.png"`
