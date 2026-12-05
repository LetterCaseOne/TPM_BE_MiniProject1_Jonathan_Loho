# Peminjaman Alat Lab

Mini Project 1 - Back End. Aplikasi sederhana untuk mencatat peminjaman alat laboratorium kampus.

> Ganti `NAMA` dan `KELAS` pada nama folder/repository: `TPM_BE_MiniProject1_[NAMA]_[KELAS]`.

## Tema
Manajemen peminjaman alat lab kampus.

## Fitur
- Form (text, select, number, date) dengan label dan pesan validasi
- Tambah, edit, hapus, dan tandai "Kembalikan" (data di array in-memory)
- Daftar tampil dinamis lewat DOM (`createElement`, `textContent`), tanpa `innerHTML`
- Simulasi async (`async/await`, Promise, `setTimeout`, `try...catch`)

## Cara menjalankan
Pakai ES Modules, jadi harus lewat local server (tidak bisa buka `index.html` langsung):
1. VS Code: install ekstensi **Live Server**, klik kanan `index.html`, pilih **Open with Live Server**.
2. Atau terminal (butuh Node.js): `npm start`, buka `http://localhost:5500`.

Untuk mencoba error pada `try...catch`, isi nama peminjam dengan kata `error`.

## Struktur
- `src/data/state.js`: data dan fungsi CRUD (tanpa DOM)
- `src/utils/helpers.js`: validasi
- `src/utils/asyncSim.js`: simulasi async
- `src/ui/render.js`: tampilan (DOM)
- `src/app.js`: penghubung event dan alur program

## Fitur JavaScript yang dipakai
Arrow function, template literal, destructuring, spread operator, `push`, `map`, `filter`, `find`, `findIndex`, `forEach`, ES Modules, `async/await`, `try...catch`.
