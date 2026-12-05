// RENDER: semua yang berhubungan dengan tampilan (DOM).
// Teks dari user selalu dimasukkan dengan textContent, BUKAN innerHTML (aman dari XSS).

const form = document.querySelector('#loan-form');
const tbody = document.querySelector('#loan-body');
const errorList = document.querySelector('#error-list');
const message = document.querySelector('#message');

// Mengisi pilihan <select> dari array
export const renderEquipmentOptions = (equipmentList) => {
  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = 'Pilih alat...';
  form.alat.append(placeholder);

  equipmentList.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    form.alat.append(option);
  });
};

// Membaca isi form menjadi object
export const readForm = () => ({
  nama: form.nama.value.trim(),
  alat: form.alat.value,
  jumlah: Number(form.jumlah.value),
  tanggalKembali: form.tanggalKembali.value
});

// Mengisi form dengan data (dipakai saat Edit)
export const fillForm = ({ nama, alat, jumlah, tanggalKembali }) => {
  form.nama.value = nama;
  form.alat.value = alat;
  form.jumlah.value = jumlah;
  form.tanggalKembali.value = tanggalKembali;
};

export const resetForm = () => {
  form.reset();
};

// Menampilkan daftar pesan error validasi
export const showErrors = (errors) => {
  errorList.replaceChildren();
  errors.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    errorList.append(li);
  });
};

export const showMessage = (text) => {
  message.textContent = text;
};

// Membuat satu tombol aksi di tabel
const createButton = (label, onClick) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
};

// Membuat satu baris <tr> dari satu data peminjaman
const createRow = (loan, { onEdit, onReturn, onDelete }) => {
  const { id, nama, alat, jumlah, tanggalKembali, dikembalikan } = loan;
  const row = document.createElement('tr');

  [id, nama, alat, jumlah, tanggalKembali, dikembalikan ? 'Dikembalikan' : 'Dipinjam'].forEach((value) => {
    const cell = document.createElement('td');
    cell.textContent = value;
    row.append(cell);
  });

  const actionCell = document.createElement('td');
  actionCell.append(createButton('Edit', () => onEdit(id)));
  if (!dikembalikan) {
    actionCell.append(createButton('Kembalikan', () => onReturn(id)));
  }
  actionCell.append(createButton('Hapus', () => onDelete(id)));
  row.append(actionCell);

  return row;
};

// Menampilkan seluruh daftar ke tabel
export const renderLoans = (loans, handlers) => {
  tbody.replaceChildren();

  if (loans.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 7;
    cell.textContent = 'Belum ada data peminjaman.';
    row.append(cell);
    tbody.append(row);
    return;
  }

  const rows = loans.map((loan) => createRow(loan, handlers));
  tbody.append(...rows);
};
