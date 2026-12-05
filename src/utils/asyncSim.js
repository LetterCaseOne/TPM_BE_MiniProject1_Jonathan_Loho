// ASYNC SIMULASI: meniru proses yang butuh waktu (nanti diganti panggilan ke server/database).

// Promise yang selesai setelah ms milidetik
export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Pura-pura menyimpan data ke server (1 detik).
// Untuk mencoba error: isi nama dengan kata "error".
export const simulateSave = async (data) => {
  await delay(1000);

  if (data.nama.toLowerCase() === 'error') {
    throw new Error('Gagal menyimpan ke server (simulasi).');
  }

  return data;
};
