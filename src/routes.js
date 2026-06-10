/**
 * Konfigurasi Rute API
 *
 * Modul ini mendefinisikan semua rute yang tersedia di Bookshelf API:
 * - POST /books : Menambahkan buku baru
 * - GET /books : Mendapatkan semua buku (dengan parameter query opsional)
 * - GET /books/{bookId} : Mendapatkan detail buku berdasarkan ID
 * - PUT /books/{bookId} : Memperbarui data buku berdasarkan ID
 * - DELETE /books/{bookId} : Menghapus buku berdasarkan ID
 *
 * Parameter Query untuk GET /books:
 * - name: Filter buku berdasarkan nama (tidak case sensitive)
 * - reading: Filter berdasarkan status sedang dibaca (0 atau 1)
 * - finished: Filter berdasarkan status selesai dibaca (0 atau 1)
 */

const {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  editBookByIdHandler,
  deleteBookByIdHandler,
  getHealthCheck,
  getBooksCountHandler,
} = require("./handler");

const routes = [
  {
    method: "POST",
    path: "/books",
    handler: addBookHandler,
  },
  {
    method: "GET",
    path: "/books",
    handler: getAllBooksHandler,
  },
  {
    method: "GET",
    path: "/books/{bookId}",
    handler: getBookByIdHandler,
  },
  {
    method: "PUT",
    path: "/books/{bookId}",
    handler: editBookByIdHandler,
  },
  {
    method: "DELETE",
    path: "/books/{bookId}",
    handler: deleteBookByIdHandler,
  },
  {
    method: "GET",
    path: "/health",
    handler: getHealthCheck,
  },
  {
    method: "GET",
    path: "/books/count",
    handler: getBooksCountHandler,
  }
];

module.exports = routes;
