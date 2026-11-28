// Isi halaman Panduan, Materi, Indikator GBL, dan Kredit.
// Ubah identitas pengembang di CREDITS bila perlu.

export const CREDITS = {
  app: 'KasusQL · Kasus 2: Harga Kacau di Gerai Kopdes',
  version: '1.1.0',
  developer: 'Septriansyah',
  role: 'Perancang, pengembang, dan penulis konten',
  year: 2026,
  purpose: 'Media pembelajaran berbasis game (game-based learning) untuk materi Data Manipulation Language (DML) pada mata pelajaran Basis Data / Informatika.',
};

/* ---------------- PANDUAN SISWA ---------------- */
export const GUIDE_STUDENT = [
  { t: 'Masuk ke kelas', d: 'Pilih "Saya siswa". Isi kode kelas 6 huruf dari guru, nama kelompok, dan nama anggota. Satu perangkat dipakai satu kelompok.', ic: 'i-glass' },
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
  { t: 'Daftar atau masuk', d: 'Pilih "Saya guru", lalu buat akun dengan nama, email, dan kata sandi (minimal 6 karakter). Berikutnya cukup masuk dengan email yang sama.', ic: 'i-teacher' },
  { t: 'Buat kelas', d: 'Isi nama kelas (contoh: XI RPL 2 · Basis Data) lalu tekan "Buat kelas". Sistem membuat kode kelas 6 huruf yang unik.', ic: 'i-table' },
  { t: 'Bagikan kode', d: 'Tekan "Tampilkan di proyektor" agar kode terbaca dari belakang kelas. Siswa masuk lewat "Saya siswa" dengan kode itu.', ic: 'i-glass' },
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

/* ---------------- INDIKATOR GAME-BASED LEARNING ---------------- */
export const GBL = [
  { group: 'Elemen struktural game (Prensky, 2001)', items: [
    ['Aturan (rules)', 'Fase dibuka guru dan langkah dikerjakan berurutan. Hasil salah −1 sidik jari, galat penulisan tidak. Sidik jari habis → latihan singkat. "Lihat jawaban" hanya setelah 2 kali salah dan bila guru mengizinkan.'],
    ['Tujuan dan sasaran (goals)', 'Memo insiden memuat 4 permintaan yang jelas. Setiap misi menuliskan sasarannya, dan Misi Akhir menuntut semua permintaan memo selesai.'],
    ['Hasil dan umpan balik (feedback)', 'Tabel hasil muncul langsung dengan baris hijau (baru), kuning (berubah), dan merah (terhapus), jumlah baris terpengaruh, pesan galat dengan baris yang ditandai, petunjuk bertahap, efek suara, dan catatan guru.'],
    ['Konflik, tantangan, kompetisi', 'Sembilan langkah dengan tingkat kesulitan naik, prediksi jumlah baris, Misi Akhir (boss) di database asli tanpa mode uji coba, COMBO, dan papan peringkat kelas.'],
    ['Interaksi', 'Menyusun kueri dari blok, memilih nilai slot, menjalankan kueri, menggeser jendela tabel, berdialog dengan tokoh, dan memilih penyebab insiden.'],
    ['Representasi dan cerita (story)', 'Kasus detektif "Harga Kacau di Gerai Kopdes" dengan tokoh Si Lup, Bu Ratna, Kang Dadan, dan Pak Joko, memo resmi, serta papan penyelidikan bergaya benang merah.'],
  ] },
  { group: 'Motivasi intrinsik (Malone, 1981)', items: [
    ['Tantangan (challenge)', 'Tujuan bertingkat dengan hasil yang belum pasti: prediksi baris, batas sidik jari, dan Misi Akhir.'],
    ['Fantasi (fantasy)', 'Siswa berperan sebagai Tim Data/detektif yang memulihkan database koperasi desa.'],
    ['Rasa ingin tahu (curiosity)', 'Misteri penyebab insiden (sabotase, virus, server, atau UPDATE tanpa WHERE) baru terjawab setelah bukti dikumpulkan. Temuan Si Lup dibuka setelah kelompok menjawab.'],
    ['Kendali (control)', 'Siswa mengatur mode uji coba, suara narasi, efek suara, kapan meminta petunjuk, dan urutan rangkaian kueri di Misi Akhir.'],
  ] },
  { group: 'Elemen gamifikasi (Deterding dkk., 2011)', items: [
    ['Poin (XP)', 'XP untuk setiap misi, bonus COMBO ×1,5, ditampilkan di HUD dan LKPD.'],
    ['Lencana (badges)', 'Enam lencana: Tanpa Jejak, Api Combo, Tangan Dingin DML, Penjaga WHERE, Penutup Kasus, Laporan Lengkap.'],
    ['Papan peringkat (leaderboard)', 'Peringkat kelompok berdasarkan XP dan langkah selesai, tampil di papan siswa, dashboard guru, dan mode proyektor.'],
    ['Level dan progres', 'Lima fase dan sembilan langkah pada peta jalur, bilah progres per fase, dan penanda langkah aktif.'],
    ['Nyawa (lives)', 'Empat sidik jari yang berkurang saat hasil salah dan bisa diisi ulang lewat latihan.'],
    ['Kolaborasi', 'Satu perangkat untuk satu kelompok, LKPD dikerjakan bersama, dan presentasi solusi di Fase 4.'],
  ] },
  { group: 'Integrasi pembelajaran', items: [
    ['Keselarasan dengan tujuan', 'Setiap misi memetakan satu tujuan pembelajaran (SELECT, INSERT, UPDATE, DELETE, WHERE).'],
    ['Sintaks model pembelajaran', 'Alur mengikuti 5 fase Problem Based Learning (Arends, 2012) yang dikendalikan guru.'],
    ['Asesmen', 'Nilai misi otomatis (100 − 5 × hasil salah, minimal 40), nilai guru per aktivitas, log kueri, dan ekspor CSV.'],
    ['Refleksi', 'Aktivitas 6 dengan pertanyaan refleksi dan pilihan langkah berpikir.'],
  ] },
];

/* ---------------- ELEMEN MULTIMEDIA ---------------- */
export const MEDIA = [
  ['Teks', 'Memo insiden, dialog tokoh, misi, materi ringkas, dan glosarium dalam Bahasa Indonesia yang baku.'],
  ['Gambar', 'Ilustrasi vektor (SVG) tokoh, ikon, papan penyelidikan, dan memo. Semuanya dibuat sendiri.'],
  ['Audio', 'Narasi suara tokoh (Web Speech API, bahasa Indonesia) dan efek suara benar/salah/menang yang dibangkitkan dengan Web Audio API.'],
  ['Animasi', 'Teks narasi yang mengetik, konfeti saat kasus selesai, efek muncul dan getar pada umpan balik. Animasi otomatis mati bila perangkat meminta gerak dikurangi.'],
  ['Interaktivitas', 'Blok kueri, jendela tabel yang bisa digeser, kuis, pilihan ganda, dan dashboard guru yang diperbarui langsung.'],
];

/* ---------------- REFERENSI ---------------- */
export const REFS = [
  'Arends, R. I. (2012). Learning to Teach (9th ed.). New York: McGraw-Hill.',
  'Deterding, S., Dixon, D., Khaled, R., & Nacke, L. (2011). From game design elements to gamefulness: Defining "gamification". Proceedings of the 15th International Academic MindTrek Conference, 9–15.',
  'Elmasri, R., & Navathe, S. B. (2016). Fundamentals of Database Systems (7th ed.). Boston: Pearson.',
  'Kiili, K. (2005). Digital game-based learning: Towards an experiential gaming model. The Internet and Higher Education, 8(1), 13–24.',
  'Malone, T. W. (1981). Toward a theory of intrinsically motivating instruction. Cognitive Science, 5(4), 333–369.',
  'Mayer, R. E. (2009). Multimedia Learning (2nd ed.). Cambridge: Cambridge University Press.',
  'Prensky, M. (2001). Digital Game-Based Learning. New York: McGraw-Hill.',
  'Silberschatz, A., Korth, H. F., & Sudarshan, S. (2020). Database System Concepts (7th ed.). New York: McGraw-Hill.',
];

export const ASSETS = [
  ['Huruf Lilita One, Nunito, Special Elite, JetBrains Mono', 'Google Fonts · SIL Open Font License 1.1'],
  ['React, React Router, Vite', 'Lisensi MIT'],
  ['Firebase JavaScript SDK', 'Apache License 2.0'],
  ['Ilustrasi tokoh, ikon, dan memo', 'Karya sendiri (SVG)'],
  ['Efek suara', 'Dibangkitkan langsung di browser (Web Audio API), tanpa file rekaman pihak lain'],
  ['Narasi suara', 'Suara sintesis bawaan perangkat (Web Speech API)'],
  ['Cerita, tokoh, dan data produk', 'Fiktif, dibuat untuk keperluan pembelajaran'],
];
