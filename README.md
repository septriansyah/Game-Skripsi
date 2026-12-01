# KasusQL · Empat kasus DML di Kopdes Sukamaju

Game belajar DML berbasis blok. Setelah masuk, kelompok siswa memakai desktop **LupOS**, komputer Tim Data Kopdes,
dengan aplikasi Pesan, Manual, Barang Bukti, Pencarian (blok kueri), Catatan, Penangkapan, Peringkat, dan Pengaturan.
Empat kasus, satu perintah per kasus: SELECT (beras raib), INSERT (nota disembunyikan), UPDATE (timbangan gabah),
DELETE (anggota hantu). Dashboard guru dipakai untuk memantau progres dan skor per kasus.
Dibangun dengan **React (Vite)** dan **Firebase (Auth + Firestore)**.

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
```

Tanpa file `.env`, aplikasi berjalan dalam **mode demo**. Data disimpan di localStorage dan tersinkron antar-tab,
jadi dashboard guru bisa dibuka di satu tab dan game siswa di tab lain untuk dicoba.

## Menghubungkan ke Firebase

1. Buat proyek di https://console.firebase.google.com
2. **Authentication → Sign-in method**: aktifkan **Email/Password** (untuk guru) dan **Anonymous** (untuk kelompok siswa).
3. **Firestore Database**: buat database (mode production).
4. **Project settings → Your apps → Web app**: salin konfigurasinya ke `.env` (lihat `.env.example`).
5. Pasang aturan keamanan & hosting:
   ```bash
   npm i -g firebase-tools
   firebase login
   firebase use --add            # pilih proyekmu
   firebase deploy --only firestore:rules
   npm run build && firebase deploy --only hosting
   ```

> Guru dan siswa sebaiknya memakai browser/profil yang berbeda. Login guru (email) dan login siswa (anonim) memakai sesi Firebase Auth yang sama di satu browser.

## Alur kelas

1. Guru membuat kelas dan membagikan kode 6 huruf.
2. Kelompok masuk lewat "Masuk sebagai siswa" dan langsung melihat desktop LupOS dengan pesan pembuka.
3. Kasus terbuka berurutan. Penangkapan baru bisa dilakukan setelah database kasus benar: SELECT menemukan tepat satu orang, atau perubahan INSERT/UPDATE/DELETE sudah sesuai bukti.
4. Perubahan data yang tidak sesuai bukti dibatalkan otomatis dan dihitung sebagai kesalahan data.
5. Papan peringkat dihitung dashboard guru dan disimpan di `classes/{code}.board`, jadi siswa bisa membacanya tanpa mengubah `firestore.rules`.

## Nilai

- **Skor kasus:** 100 − 10 × salah tangkap − 5 × kesalahan data, minimal 40. Galat penulisan dan SELECT tidak mengurangi skor.
- **Nilai akhir:** rata-rata skor kasus yang sudah selesai. Unduh lewat "Unduh nilai (CSV)".

## Struktur kode

```
src/desk/cases.js     data 4 kasus: tabel, bukti, tersangka, keadaan akhir yang benar, manual, pesan
src/desk/engine.js    mesin blok kueri umum dan penilaian perubahan data
src/desk/art.jsx      ilustrasi SVG: 4 latar, 12 barang bukti, potret tokoh, ikon desktop
src/desk/Desktop.jsx  desktop LupOS dan aplikasinya
src/teacher/*         dashboard guru: progres, skor, catatan, log kueri, CSV
src/pages/Info.jsx    halaman panduan siswa, guru, dan materi
```

Data kelompok di Firestore memakai `v: 3`. Kelompok dari versi lama (papan Kasus 2) otomatis mulai dari Kasus 1.

## Admin

Halaman admin tidak ditautkan dari mana pun. Buka langsung `…/#/admin`, lalu masuk dengan `admin@kasusql.app`
(atau admin Ngulik `admin@ngulik.app`; daftar email admin ada di `src/lib/db.js` dan `firestore.rules`).
Admin melihat semua guru, semua kode kelas, dan semua kelompok, dan bisa membuka kelas mana pun seperti guru pemiliknya.
`firestore.rules` dipakai bersama proyek ngulik-react, jadi jaga isinya tetap sama di kedua proyek.
Di mode demo, kata sandi admin `admin123`.

