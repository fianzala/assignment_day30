# Toko Silent Majority

Aplikasi katalog produk berbasis React yang menggunakan Fake Store API. Pengguna dapat melihat produk, membuka detail produk, dan menjelajahi produk berdasarkan kategori. Admin dapat mengelola produk melalui halaman khusus.

## Fitur utama

- Menampilkan daftar produk dan detail setiap produk.
- Menampilkan kategori dan produk berdasarkan kategori.
- Login demo dengan pilihan peran Pembeli atau Admin.
- Halaman kategori dan produk berdasarkan kategori dibatasi untuk role `buyer`.
- Halaman Kelola Produk dibatasi untuk role `admin`, dengan fitur tambah, ubah, dan hapus produk.
- Tampilan responsif menggunakan Tailwind CSS.

## Teknologi dan library

- React 19
- React DOM 19
- React Router DOM 7
- Tailwind CSS 4
- Vite 8
- `@tailwindcss/vite`
- Oxlint

## Instalasi

Pastikan Node.js dan npm sudah terpasang, lalu jalankan perintah berikut dari folder proyek:

```bash
npm install
```

## Menjalankan aplikasi

Jalankan server pengembangan:

```bash
npm run dev
```

Buka URL lokal yang ditampilkan Vite di terminal.

Perintah lain yang tersedia:

```bash
npm run build
npm run preview
npm run lint
```

## Halaman dan akses

| Halaman | Path | Akses |
| --- | --- | --- |
| Beranda | `/` | Publik |
| Daftar produk | `/products` | Publik |
| Detail produk | `/products/:id` | Publik |
| Login | `/login` | Publik |
| Kategori | `/categories` | Role `buyer` |
| Produk berdasarkan kategori | `/categories/:category` | Role `buyer` |
| Kelola Produk | `/manage-products` | Role `admin` |

Login pada proyek ini adalah simulasi berbasis role, bukan sistem autentikasi produksi. Informasi user disimpan di `localStorage`; pembatasan route di frontend tidak menggantikan otorisasi di backend.

## Endpoint API

API dasar: [https://fakestoreapi.com](https://fakestoreapi.com)

| Method | Endpoint | Kegunaan |
| --- | --- | --- |
| `GET` | `/products` | Mengambil daftar produk |
| `GET` | `/products/:id` | Mengambil detail produk |
| `GET` | `/products/categories` | Mengambil daftar kategori |
| `GET` | `/products/category/:category` | Mengambil produk pada kategori |
| `POST` | `/products` | Simulasi membuat produk |
| `PATCH` | `/products/:id` | Simulasi memperbarui produk |
| `DELETE` | `/products/:id` | Simulasi menghapus produk |

## Catatan Fake Store API

Fake Store API menyediakan data contoh. Operasi `POST`, `PATCH`, dan `DELETE` memberikan respons simulasi, tetapi perubahan tidak disimpan secara permanen di server. Karena itu, perubahan dari halaman Kelola Produk hanya terlihat di state aplikasi saat ini dan dapat hilang setelah halaman dimuat ulang.

## Repository

[GitHub: fianzala/assignment_day30](https://github.com/fianzala/assignment_day30)

Use Final Version:
git clone --branch final https://github.com/fianzala/assignment_day30.git
