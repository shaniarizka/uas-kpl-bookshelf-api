/**
 * Handler untuk Bookshelf API
 *
 * Modul ini berisi semua fungsi handler untuk endpoint Bookshelf API.
 * Setiap handler mengimplementasikan logika bisnis dan aturan validasi tertentu.
 */

const { nanoid } = require("nanoid");
const books = require("./books");

/**
 * Handler untuk menambahkan buku baru
 * POST /books
 *
 * @param {Object} request - Objek request Hapi
 * @param {Object} h - Toolkit response Hapi
 * @returns {Object} Objek response
 *
 * Aturan Validasi:
 * 1. Nama buku tidak boleh kosong
 * 2. readPage tidak boleh lebih besar dari pageCount
 */
const addBookHandler = (request, h) => {
  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = request.payload;

  if (!name) {
    const response = h.response({
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    });
    response.code(400);
    return response;
  }

  if (readPage > pageCount) {
    const response = h.response({
      status: "fail",
      message:
        "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    });
    response.code(400);
    return response;
  }

  const id = nanoid();
  const finished = pageCount === readPage;
  const insertedAt = new Date().toISOString();
  const updatedAt = insertedAt;

  const newBook = {
    id,
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    finished,
    reading,
    insertedAt,
    updatedAt,
  };

  books.push(newBook);

  const isSuccess = books.filter((book) => book.id === id).length > 0;

  if (isSuccess) {
    const response = h.response({
      status: "success",
      message: "Buku berhasil ditambahkan",
      data: {
        bookId: id,
      },
    });
    response.code(201);
    return response;
  }

  const response = h.response({
    status: "fail",
    message: "Buku gagal ditambahkan",
  });
  response.code(500);
  return response;
};

/**
 * Handler untuk mendapatkan semua buku
 * GET /books
 *
 * @param {Object} request - Objek request Hapi
 * @param {Object} h - Toolkit response Hapi
 * @returns {Object} Objek response dengan daftar buku yang difilter
 *
 * Parameter Query:
 * - name: Filter berdasarkan nama buku (tidak case sensitive)
 * - reading: Filter berdasarkan status sedang dibaca (0 atau 1)
 * - finished: Filter berdasarkan status selesai dibaca (0 atau 1)
 */
const getAllBooksHandler = (request, h) => {
  const { name, reading, finished } = request.query;

  let filteredBooks = books;

  if (name) {
    filteredBooks = filteredBooks.filter((book) =>
      book.name.toLowerCase().includes(name.toLowerCase()),
    );
  }

  if (reading !== undefined) {
    filteredBooks = filteredBooks.filter(
      (book) => book.reading === (reading === "1"),
    );
  }

  if (finished !== undefined) {
    filteredBooks = filteredBooks.filter(
      (book) => book.finished === (finished === "1"),
    );
  }

  const response = h.response({
    status: "success",
    data: {
      books: filteredBooks.map((book) => ({
        id: book.id,
        name: book.name,
        publisher: book.publisher,
      })),
    },
  });
  response.code(200);
  return response;
};

/**
 * Handler untuk mendapatkan detail buku berdasarkan ID
 * GET /books/{bookId}
 *
 * @param {Object} request - Objek request Hapi
 * @param {Object} h - Toolkit response Hapi
 * @returns {Object} Objek response dengan detail buku atau error 404
 */
const getBookByIdHandler = (request, h) => {
  const { bookId } = request.params;

  const book = books.filter((n) => n.id === bookId)[0];

  if (book !== undefined) {
    return {
      status: "success",
      data: {
        book,
      },
    };
  }

  const response = h.response({
    status: "fail",
    message: "Buku tidak ditemukan",
  });
  response.code(404);
  return response;
};

/**
 * Handler untuk memperbarui data buku
 * PUT /books/{bookId}
 *
 * @param {Object} request - Objek request Hapi
 * @param {Object} h - Toolkit response Hapi
 * @returns {Object} Objek response
 *
 * Aturan Validasi:
 * 1. Nama buku tidak boleh kosong
 * 2. readPage tidak boleh lebih besar dari pageCount
 * 3. ID buku harus ada
 */
const editBookByIdHandler = (request, h) => {
  const { bookId } = request.params;

  const {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  } = request.payload;

  if (!name) {
    const response = h.response({
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku",
    });
    response.code(400);
    return response;
  }

  if (readPage > pageCount) {
    const response = h.response({
      status: "fail",
      message:
        "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
    });
    response.code(400);
    return response;
  }

  const index = books.findIndex((book) => book.id === bookId);

  if (index !== -1) {
    const finished = pageCount === readPage;
    const updatedAt = new Date().toISOString();

    books[index] = {
      ...books[index],
      name,
      year,
      author,
      summary,
      publisher,
      pageCount,
      readPage,
      finished,
      reading,
      updatedAt,
    };

    const response = h.response({
      status: "success",
      message: "Buku berhasil diperbarui",
    });
    response.code(200);
    return response;
  }

  const response = h.response({
    status: "fail",
    message: "Gagal memperbarui buku. Id tidak ditemukan",
  });
  response.code(404);
  return response;
};

/**
 * Handler untuk menghapus buku
 * DELETE /books/{bookId}
 *
 * @param {Object} request - Objek request Hapi
 * @param {Object} h - Toolkit response Hapi
 * @returns {Object} Objek response
 */
const deleteBookByIdHandler = (request, h) => {
  const { bookId } = request.params;

  const index = books.findIndex((book) => book.id === bookId);

  if (index !== -1) {
    books.splice(index, 1);
    const response = h.response({
      status: "success",
      message: "Buku berhasil dihapus",
    });
    response.code(200);
    return response;
  }

  const response = h.response({
    status: "fail",
    message: "Buku gagal dihapus. Id tidak ditemukan",
  });
  response.code(404);
  return response;
};

const getHealthCheck = (request, h) => ({
  status: "success",
  message: "API berjalan dengan baik",
});

const getBooksCountHandler = (request, h) => {
  const totalBooks = books.length;
  const totalReading = books.filter((book) => book.reading).length;
  const totalFinished = books.filter((book) => book.finished).length;

  const response = h.response({
    status: "success",
    data: {
      totalBooks,
      totalReading,
      totalFinished,
    },
  });

  response.code(200);
  return response;
};

module.exports = {
  addBookHandler,
  getAllBooksHandler,
  getBookByIdHandler,
  editBookByIdHandler,
  deleteBookByIdHandler,
  getHealthCheck,
  getBooksCountHandler,
};
