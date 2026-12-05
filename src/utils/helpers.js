// HELPERS: fungsi kecil pembantu (validasi).

// Mengembalikan array pesan error. Array kosong = data valid.
export const validateLoan = ({ nama, alat, jumlah, tanggalKembali }) => {
  const errors = [];

  if (nama.length < 3) errors.push('Nama minimal 3 karakter.');
  if (alat === '') errors.push('Pilih alat terlebih dahulu.');
  if (!Number.isInteger(jumlah) || jumlah < 1) errors.push('Jumlah minimal 1.');
  if (tanggalKembali === '') errors.push('Tanggal kembali wajib diisi.');

  return errors;
};
