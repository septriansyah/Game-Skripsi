// Isi halaman Panduan dan Materi.

/* ---------------- PANDUAN SISWA ---------------- */
export const GUIDE_STUDENT = [
  { t: 'Masuk ke kelas', d: 'Pilih "Masuk sebagai siswa". Isi kode kelas 6 huruf dari guru, nama kelompok, dan nama anggota. Satu perangkat dipakai satu kelompok.', ic: 'i-glass' },
  { t: 'Baca papan penyelidikan', d: 'Ikuti pin dari kiri atas sampai Misi Akhir. Pin kuning adalah langkahmu sekarang. Pin bergembok berarti langkah sebelumnya belum selesai atau fasenya belum dibuka guru.', ic: 'i-table' },
  { t: 'Fase 1–2: pahami masalah', d: 'Baca memo insiden dan dengarkan narasi tokoh (tombol "Suara narasi"). Isi Aktivitas 1 (masalah yang ditemukan) dan Aktivitas 2 (rencana 4 langkah).', ic: 'i-speaker' },
  { t: 'Fase 3: susun kueri dari blok', d: 'Ketuk blok di "Kotak blok" untuk menambahkannya ke area kerja, pilih nilai di setiap slot, lalu tekan "Jalankan". Nyalakan "Mode uji coba" untuk mencoba tanpa mengubah data.', ic: 'i-check' },
  { t: 'Jaga sidik jari (nyawa)', d: 'Kamu punya 4 sidik jari. Hasil yang salah mengurangi 1 sidik jari, sedangkan galat penulisan tidak. Jika habis, kerjakan latihan singkat untuk mengisinya lagi.', ic: 'i-print' },
  { t: 'Kumpulkan XP dan lencana', d: 'Setiap misi memberi XP. Benar di percobaan pertama tiga kali berturut-turut memicu COMBO (XP ×1,5). Ada 6 lencana dan papan peringkat kelas.', ic: 'i-star' },
  { t: 'Fase 4–5: solusi dan refleksi', d: 'Di Misi Akhir, susun rangkaian kueri di database asli lalu tentukan penyebab insiden. Tutup dengan refleksi di Aktivitas 6.', ic: 'i-skull' },
  { t: 'Buku kerja (LKPD)', d: 'Semua jawaban tersimpan otomatis dan bisa dilihat di "Buku kerja kelompok". Kamu bisa menyalin, mengunduh, atau mencetaknya. Jangan tekan "Keluar" sebelum selesai.', ic: 'i-badge' },
];

/* ---------------- PANDUAN GURU ---------------- */
export const GUIDE_TEACHER = [
  { t: 'Daftar atau masuk', d: 'Buka "Dashboard guru", lalu buat akun dengan nama, email, dan kata sandi (minimal 6 karakter). Berikutnya cukup masuk dengan email yang sama.', ic: 'i-teacher' },
  { t: 'Buat kelas', d: 'Isi nama kelas (contoh: XI RPL 2 · Basis Data) lalu tekan "Buat kelas". Sistem membuat kode kelas 6 huruf yang unik.', ic: 'i-table' },
  { t: 'Bagikan kode', d: 'Tekan "Tampilkan di proyektor" agar kode terbaca dari belakang kelas. Siswa masuk lewat "Masuk sebagai siswa" dengan kode itu.', ic: 'i-glass' },
  { t: 'Atur fase (sintaks PBL)', d: 'Di "Kendali fase", buka Fase 1 sampai 5 sesuai jalannya pembelajaran. Siswa tidak bisa melewati fase yang belum dibuka.', ic: 'i-lock' },
  { t: 'Pantau langsung', d: 'Dashboard menampilkan progres 9 langkah, XP, sidik jari, kesalahan paling sering, prediksi Misi 3, dan kelompok yang perlu bantuan. Papan peringkat ikut tampil di layar siswa selama dashboard terbuka.', ic: 'i-star' },
  { t: 'Bantu yang tertinggal', d: 'Aktifkan "Izinkan tombol Lihat jawaban" bila banyak kelompok buntu. Tombol itu muncul setelah 2 kali salah di satu misi.', ic: 'i-speaker' },
  { t: 'Nilai dan beri catatan', d: 'Klik baris kelompok untuk membaca LKPD, log kueri, dan memberi nilai 0–100 per aktivitas. Catatan guru tampil di papan siswa.', ic: 'i-check' },
  { t: 'Unduh rekap nilai', d: 'Tekan "Unduh nilai (CSV)" untuk mendapatkan nilai dan semua jawaban LKPD. File bisa dibuka di Excel atau Google Sheets.', ic: 'i-badge' },
];

export const TEACHER_FLOW = [
  ['Pendahuluan (10 menit)', 'Buka Fase 1. Tampilkan kode kelas, sampaikan tujuan pembelajaran, minta kelompok membaca memo.'],
  ['Fase 1–2 (15 menit)', 'Kelompok mengisi Aktivitas 1–2. Buka Fase 2 setelah sebagian besar kelompok selesai Aktivitas 1.'],
  ['Fase 3 (35 menit)', 'Buka Fase 3. Pantau grafik "Kesalahan paling sering" dan bahas bersama bila satu kesalahan mendominasi.'],
  ['Fase 4 (15 menit)', 'Buka Fase 4. Minta 1–2 kelompok mempresentasikan rangkaian kueri Misi Akhir.'],
  ['Fase 5 (10 menit)', 'Buka Fase 5. Kelompok menulis refleksi. Tampilkan papan peringkat, beri apresiasi, lalu unduh nilai.'],
];

/* ---------------- TUJUAN & MATERI ---------------- */
export const OBJECTIVES = [
  'Menjelaskan fungsi perintah SELECT, INSERT, UPDATE, dan DELETE dalam pengelolaan data.',
  'Menuliskan perintah INSERT untuk menambah baris sesuai urutan kolom tabel.',
  'Menggunakan UPDATE dan DELETE dengan klausa WHERE agar hanya baris yang dimaksud yang berubah.',
  'Memprediksi jumlah baris yang terpengaruh, lalu memverifikasi hasilnya dengan SELECT.',
  'Menganalisis penyebab insiden data (UPDATE tanpa WHERE) dan menyusun solusi yang aman.',
];

export const MATERI = [
  { k: 'SELECT', c: 'c-ambil', what: 'Mengambil (membaca) data tanpa mengubahnya.', sql: "SELECT *\nFROM produk\nWHERE kategori = 'Elektronik';", note: 'Pakai SELECT sebelum dan sesudah mengubah data untuk memastikan hasilnya.' },
  { k: 'INSERT', c: 'c-ubah', what: 'Menambahkan baris baru ke tabel.', sql: "INSERT INTO produk (id, nama, kategori, harga, stok)\nVALUES (9, 'Pompa Air Listrik', 'Elektronik', 750000, 5);", note: 'Urutan nilai harus sama dengan urutan kolom. INSERT tidak memakai WHERE.' },
  { k: 'UPDATE', c: 'c-ubah', what: 'Mengubah nilai kolom pada baris yang sudah ada.', sql: 'UPDATE produk\nSET harga = 9000000\nWHERE id = 3;', note: 'Tanpa WHERE, SEMUA baris ikut berubah. Inilah penyebab insiden di Gerai Kopdes.' },
  { k: 'DELETE', c: 'danger', what: 'Menghapus baris dari tabel.', sql: 'DELETE FROM produk\nWHERE id = 5;', note: 'Tanpa WHERE, seluruh isi tabel terhapus.' },
  { k: 'WHERE', c: 'c-saring', what: 'Menyaring baris yang dikenai perintah.', sql: 'WHERE id = 3\nWHERE harga >= 500000\nWHERE kategori = \'Alat Tani\' AND stok < 10', note: 'Kolom id adalah PRIMARY KEY (unik), jadi paling aman untuk menunjuk satu baris.' },
];

export const GLOSSARY = [
  ['DML', 'Data Manipulation Language: kelompok perintah SQL untuk membaca dan mengubah isi tabel.'],
  ['Baris (record)', 'Satu data utuh, misalnya satu produk.'],
  ['Kolom (field)', 'Atribut data, misalnya nama atau harga.'],
  ['PRIMARY KEY', 'Kolom yang nilainya unik untuk setiap baris, di sini kolom id.'],
  ['Baris terpengaruh', 'Jumlah baris yang ditambah, diubah, atau dihapus oleh satu perintah.'],
  ['Mode uji coba', 'Menjalankan kueri lalu mengembalikan data seperti semula (mirip ROLLBACK).'],
];
