// Isi halaman Panduan dan Materi.

/* ---------------- PANDUAN SISWA ---------------- */
export const GUIDE_STUDENT = [
  { t: 'Masuk ke kelas', d: 'Pilih "Masuk sebagai siswa". Isi kode kelas 6 huruf dari guru, nama kelompok, dan nama anggota. Satu perangkat dipakai satu kelompok.' },
  { t: 'Kenali desktop LupOS', d: 'Setelah masuk, kalian melihat komputer Tim Data Kopdes. Ketuk ikon untuk membuka aplikasi: Pesan, Data Mentah, Manual, Barang Bukti, Pencarian, Catatan, Penangkapan, Peringkat, dan Pengaturan.' },
  { t: 'Baca surat kasus', d: 'Buka Pesan. Bu Ratna mengirim satu surat untuk setiap kasus. Tekan "Dengarkan" kalau ingin suratnya dibacakan.' },
  { t: 'Baca data mentah', d: 'Di awal setiap kasus, jendela Data Mentah terbuka dan menampilkan isi lengkap tabel kasus. Baca dulu kolom dan barisnya sebelum menyusun kueri.' },
  { t: 'Pelajari babnya di Manual', d: 'Manual berisi empat bab: SELECT, INSERT, UPDATE, DELETE. Bab terbuka sesuai kasus yang sedang dikerjakan.' },
  { t: 'Periksa barang bukti', d: 'Setiap kasus punya tiga gambar bukti, misalnya rekaman CCTV, nota, atau foto timbangan. Angka dan tulisan di gambar itulah yang dipakai di kueri.' },
  { t: 'Susun kueri dari blok', d: 'Di Pencarian, ketuk blok untuk menambahkannya, pilih isi setiap slot, lalu tekan "Jalankan kueri". Kalau perubahan data tidak sesuai bukti, Si Lup memulihkan database dan skor kasus berkurang.' },
  { t: 'Tangkap pelakunya', d: 'Saat database kasus sudah benar, aplikasi Penangkapan terbuka. Pilih satu dari empat tersangka. Salah tangkap mengurangi skor 10 poin.' },
  { t: 'Catat dan lanjutkan', d: 'Tulis temuan kelompok di Catatan. Setelah satu kasus ditutup, surat kasus berikutnya masuk ke Pesan. Ada empat kasus.' },
];

/* ---------------- PANDUAN GURU ---------------- */
export const GUIDE_TEACHER = [
  { t: 'Daftar atau masuk', d: 'Pilih "Dashboard guru", lalu buat akun dengan nama, email, dan kata sandi (minimal 6 karakter).' },
  { t: 'Buat kelas', d: 'Isi nama kelas lalu tekan "Buat kelas". Sistem membuat kode kelas 6 huruf.' },
  { t: 'Bagikan kode', d: 'Tekan "Tampilkan di proyektor" agar kode terbaca dari belakang kelas. Siswa masuk lewat "Masuk sebagai siswa".' },
  { t: 'Pantau progres', d: 'Dashboard menampilkan kasus yang sudah diselesaikan setiap kelompok, skor per kasus, kesalahan data, dan salah tangkap. Kasus terbuka berurutan, jadi guru tidak perlu membuka fase.' },
  { t: 'Lihat detail kelompok', d: 'Klik baris kelompok untuk membaca catatan setiap kasus dan log kueri yang mereka jalankan.' },
  { t: 'Tampilkan peringkat', d: 'Tekan "Tampilkan peringkat di proyektor" untuk apresiasi. Peringkat juga muncul di aplikasi Peringkat siswa selama dashboard terbuka.' },
  { t: 'Unduh rekap nilai', d: 'Tekan "Unduh nilai (CSV)". Isinya skor setiap kasus, skor total, nilai akhir, dan catatan kelompok.' },
];

export const TEACHER_FLOW = [
  ['Pendahuluan (10 menit)', 'Tampilkan kode kelas, sampaikan tujuan pembelajaran, dan minta kelompok membaca pesan pembuka di LupOS.'],
  ['Kasus 1 · SELECT (15 menit)', 'Kelompok mencari pelaku pencurian beras dengan SELECT, WHERE, dan AND.'],
  ['Kasus 2 · INSERT (15 menit)', 'Kelompok memasukkan tiga nota yang disembunyikan, lalu membaca rekap kas.'],
  ['Kasus 3 · UPDATE (20 menit)', 'Kelompok memperbaiki berat gabah. Bahas bersama bahaya UPDATE tanpa WHERE.'],
  ['Kasus 4 · DELETE (20 menit)', 'Kelompok menghapus anggota fiktif. Tutup dengan papan peringkat dan refleksi singkat.'],
];

export const SCORING = [
  'Skor setiap kasus dimulai dari 100.',
  'Salah tangkap mengurangi 10 poin, kesalahan data (perubahan yang tidak sesuai bukti) mengurangi 5 poin. Skor minimal 40.',
  'Galat penulisan kueri dan menjalankan SELECT tidak mengurangi skor.',
  'Nilai akhir = rata-rata skor kasus yang sudah diselesaikan.',
];

/* ---------------- TUJUAN ---------------- */
export const OBJECTIVES = [
  'Menjelaskan fungsi perintah SELECT, INSERT, UPDATE, dan DELETE dalam pengelolaan data.',
  'Menyusun SELECT dengan WHERE dan AND untuk menemukan data yang memenuhi beberapa syarat.',
  'Menuliskan INSERT untuk menambah baris sesuai urutan kolom tabel.',
  'Menggunakan UPDATE dan DELETE dengan WHERE agar hanya baris yang dimaksud yang berubah.',
  'Menghubungkan bukti di dunia nyata dengan isi database untuk menarik kesimpulan.',
];

export const GLOSSARY = [
  ['DML', 'Data Manipulation Language: kelompok perintah SQL untuk membaca dan mengubah isi tabel.'],
  ['Baris (record)', 'Satu data utuh, misalnya satu nota atau satu anggota.'],
  ['Kolom (field)', 'Atribut data, misalnya nama, jam, atau berat_kg.'],
  ['Kunci (primary key)', 'Kolom yang nilainya unik untuk setiap baris, misalnya id atau no_nota.'],
  ['Baris terpengaruh', 'Jumlah baris yang ditambah, diubah, atau dihapus oleh satu perintah.'],
  ['Galat', 'Pesan ketika susunan kueri belum benar, misalnya slot kosong atau urutan blok keliru.'],
];
