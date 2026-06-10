# Bookshelf API - UAS Kualitas Perangkat Lunak

## Deskripsi

Bookshelf API merupakan aplikasi backend berbasis Node.js dan Hapi Framework yang digunakan untuk mengelola data buku. API ini menyediakan fitur CRUD (Create, Read, Update, Delete) serta endpoint tambahan untuk pengecekan status server dan perhitungan jumlah buku.

Pengujian API dilakukan menggunakan Postman sebagai bagian dari Ujian Akhir Semester (UAS) Praktikum Kualitas Perangkat Lunak.

## Teknologi yang Digunakan

* Node.js
* Hapi Framework
* NanoID
* Postman

## Menjalankan Project

Clone repository:

```bash
git clone <repository-url>
```

Masuk ke folder project:

```bash
cd bookshelf-api
```

Install dependency:

```bash
npm install
```

Jalankan server:

```bash
npm run start
```

Server akan berjalan pada:

```text
http://localhost:9000
```

## Endpoint API

### Menambahkan Buku

```http
POST /books
```

### Mendapatkan Semua Buku

```http
GET /books
```

### Mendapatkan Detail Buku

```http
GET /books/{bookId}
```

### Memperbarui Buku

```http
PUT /books/{bookId}
```

### Menghapus Buku

```http
DELETE /books/{bookId}
```

## Endpoint Tambahan

### Health Check

Digunakan untuk memastikan server berjalan dengan baik.

```http
GET /health
```

Contoh Response:

```json
{
  "status": "success",
  "message": "API berjalan dengan baik"
}
```

### Menghitung Jumlah Buku

Digunakan untuk menampilkan jumlah buku yang tersimpan pada sistem.

```http
GET /books/count
```

Contoh Response:

```json
{
  "status": "success",
  "data": {
    "totalBooks": 5
  }
}
```

## Pengujian

Pengujian API dilakukan menggunakan Postman dengan skenario:

* POST /books (Berhasil)
* GET /books (Berhasil)
* GET /books/{id} (Berhasil)
* PUT /books/{id} (Berhasil)
* DELETE /books/{id} (Berhasil)
* POST /books (Gagal - Validasi)
* GET /books/{id} (Gagal - Data Tidak Ditemukan)
* GET /health
* GET /books/count


