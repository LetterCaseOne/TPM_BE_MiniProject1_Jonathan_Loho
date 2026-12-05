// APP: penghubung antara data (state) dan tampilan (render).
import { equipmentList, getLoans, findLoan, addLoan, updateLoan, deleteLoan } from './data/state.js';
import { validateLoan } from './utils/helpers.js';
import { simulateSave } from './utils/asyncSim.js';
import {
  renderEquipmentOptions, readForm, fillForm, resetForm,
  showErrors, showMessage, renderLoans
} from './ui/render.js';

const form = document.querySelector('#loan-form');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');

// null = sedang menambah data baru; angka = sedang mengedit data dengan id tersebut
let editingId = null;

// Menggambar ulang tabel dari data terbaru
const refresh = () => {
  renderLoans(getLoans(), { onEdit: startEdit, onReturn: handleReturn, onDelete: handleDelete });
};

const leaveEditMode = () => {
  editingId = null;
  resetForm();
  submitBtn.textContent = 'Simpan';
  cancelBtn.hidden = true;
};

// ---------- Tambah / Edit ----------
const handleSubmit = async (event) => {
  event.preventDefault(); // cegah halaman reload

  const data = readForm();
  const errors = validateLoan(data);
  showErrors(errors);

  if (errors.length > 0) return; // ada error: berhenti

  showMessage('Menyimpan...');
  submitBtn.disabled = true;

  try {
    await simulateSave(data); // tunggu proses "server" selesai

    if (editingId === null) {
      addLoan(data);
    } else {
      updateLoan(editingId, data);
    }

    leaveEditMode();
    refresh();
    showMessage(`Data ${data.nama} berhasil disimpan.`); // template literal
  } catch (error) {
    showMessage(error.message); // jika simulasi gagal
  } finally {
    submitBtn.disabled = false; // selalu dijalankan, berhasil atau gagal
  }
};

// ---------- Edit ----------
function startEdit(id) {
  const loan = findLoan(id);
  editingId = id;
  fillForm(loan);
  submitBtn.textContent = 'Simpan perubahan';
  cancelBtn.hidden = false;
}

// ---------- Kembalikan ----------
function handleReturn(id) {
  updateLoan(id, { dikembalikan: true });
  refresh();
}

// ---------- Hapus ----------
function handleDelete(id) {
  const { nama } = findLoan(id);
  if (!confirm(`Yakin hapus data milik ${nama}?`)) return;
  deleteLoan(id);
  if (editingId === id) leaveEditMode();
  refresh();
}

// ---------- Mulai ----------
renderEquipmentOptions(equipmentList);
refresh();

form.addEventListener('submit', handleSubmit);
cancelBtn.addEventListener('click', () => {
  leaveEditMode();
  showErrors([]);
  showMessage('');
});
