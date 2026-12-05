// STATE: tempat menyimpan data dan fungsi untuk mengolahnya.
// File ini TIDAK boleh menyentuh DOM (tidak ada document di sini).

// Daftar alat untuk pilihan di <select>
export const equipmentList = ['Osiloskop', 'Multimeter', 'Arduino Uno', 'Raspberry Pi', 'Proyektor'];

// Data peminjaman disimpan di array of objects (in-memory)
let loans = [];
let nextId = 1;

// READ: ambil semua data (salinan, supaya array asli tidak diubah dari luar)
export const getLoans = () => [...loans];

// READ: cari satu data berdasarkan id
export const findLoan = (id) => loans.find((loan) => loan.id === id);

// CREATE: tambah data baru
export const addLoan = (data) => {
  const loan = { id: nextId++, ...data, dikembalikan: false };
  loans.push(loan);
  return loan;
};

// UPDATE: ubah sebagian data (changes) pada id tertentu
export const updateLoan = (id, changes) => {
  const index = loans.findIndex((loan) => loan.id === id);
  if (index === -1) return;
  loans[index] = { ...loans[index], ...changes };
};

// DELETE: buang data dengan id tertentu
export const deleteLoan = (id) => {
  loans = loans.filter((loan) => loan.id !== id);
};
