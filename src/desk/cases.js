// Empat kasus Kopdes Sukamaju. Satu kasus = satu perintah DML.
// Setiap tabel: cols [{ n, t: 'num'|'text', key?, money?, unit? }], rows [objek].

const T = (cols, rows) => ({ cols, rows });
const N = (n, extra = {}) => ({ n, t: 'num', ...extra });
const S = (n, extra = {}) => ({ n, t: 'text', ...extra });

export const PEOPLE = {
  lup: { name: 'Si Lup', role: 'Asisten detektif' },
  ratna: { name: 'Bu Ratna', role: 'Ketua Kopdes', look: { hijab: '#C23B3F', shirt: '#F4F1EA', skin: '#C98E62' } },
  bhabin: { name: 'Pak Bhabin', role: 'Polisi desa', look: { hair: '#2A2420', shirt: '#7A5A35', skin: '#B97E55', cap: '#3B4A2A', mustache: true } },
  // kasus 1
  darto: { name: 'Pak Darto', role: 'Penjaga gudang', look: { hair: '#8A8A8A', shirt: '#4B5D7A', skin: '#B97E55', mustache: true } },
  lastri: { name: 'Bu Lastri', role: 'Staf gudang', look: { hijab: '#3F7A5C', shirt: '#E9D9B0', skin: '#C98E62' } },
  ujang: { name: 'Ujang', role: 'Kuli angkut', look: { hair: '#1F1A17', shirt: '#9A4E2A', skin: '#A86E45' } },
  yogi: { name: 'Yogi', role: 'Sopir pikap', look: { hair: '#2B2018', shirt: '#2F6E8E', skin: '#B8835A', cap: '#E8B623' } },
  // kasus 2
  sinta: { name: 'Neng Sinta', role: 'Kasir shift pagi', look: { hair: '#2A1C14', shirt: '#E07A9B', skin: '#D9A27A', long: true } },
  rudi: { name: 'Rudi', role: 'Kasir shift siang', look: { hair: '#1C1612', shirt: '#5B8C5A', skin: '#C08A5F', glasses: true } },
  endah: { name: 'Bu Endah', role: 'Kasir shift sore', look: { hijab: '#7A5AA6', shirt: '#F2E6D0', skin: '#C98E62' } },
  dadan: { name: 'Kang Dadan', role: 'Admin input data', look: { hair: '#3A2A20', shirt: '#DB4F93', skin: '#C9925F' } },
  // kasus 3
  udin: { name: 'Pak Udin', role: 'Petugas timbang pagi', look: { hair: '#5A5A5A', shirt: '#A0522D', skin: '#A9754C', cap: '#6E6E6E' } },
  asep: { name: 'Asep', role: 'Petugas timbang siang', look: { hair: '#241A14', shirt: '#C9A227', skin: '#B57C52' } },
  wati: { name: 'Bu Wati', role: 'Pencatat setoran', look: { hijab: '#2E6F8E', shirt: '#EFE7D6', skin: '#C98E62', glasses: true } },
  karta: { name: 'Pak Karta', role: 'Petani pelapor', look: { hair: '#7A7A7A', shirt: '#6B8E4E', skin: '#9C6B44', cap: '#C8A15A' } },
  // kasus 4
  hendra: { name: 'Pak Hendra', role: 'Sekretaris Kopdes', look: { hair: '#1E1A16', shirt: '#E8E2D4', skin: '#C08A5F', glasses: true, mustache: true } },
  yuyun: { name: 'Bu Yuyun', role: 'Penyalur pupuk', look: { hijab: '#B5652E', shirt: '#F1E3C8', skin: '#C98E62' } },
  joko: { name: 'Pak Joko', role: 'Bendahara', look: { hair: '#8A8A8A', shirt: '#8A5A2B', skin: '#B97E55', mustache: true } },
  rina: { name: 'Teh Rina', role: 'Operator data', look: { hair: '#2A1C14', shirt: '#4E7FBF', skin: '#D3A07A', long: true } },
};

export const CASES = [
  {
    id: 'c1', n: 1, kind: 'SELECT', title: 'Beras Raib dari Gudang', place: 'Gudang beras Kopdes', wall: 'gudang',
    tools: ['SELECT', 'FROM', 'WHERE', 'AND'],
    msg: {
      from: 'ratna', subject: 'Kasus 1 · Beras raib dari gudang',
      body: [
        'Rabu pagi, Pak Darto melapor sepuluh karung beras hilang dari gudang Kopdes. Gudang dikunci pukul 22.00, tetapi mesin kartu akses mencatat setiap pintu yang dibuka sepanjang Selasa.',
        'Datanya ada di tabel akses_gudang. Periksa tiga barang bukti, lalu cari siapa yang membuka pintu belakang setelah gudang dikunci.',
        'Pakai perintah SELECT. Di kasus ini kalian cukup membaca data, jangan mengubah apa pun.',
      ],
    },
    evidence: [
      { art: 'cctv', title: 'Cuplikan CCTV kamera 2', caption: 'Kamera di pintu belakang merekam seseorang bertopi kuning mendorong troli berisi karung. Perhatikan jam di pojok rekaman.' },
      { art: 'jejak', title: 'Jejak troli di lantai gudang', caption: 'Bekas roda troli berlumpur mengarah ke pintu belakang, bukan ke pintu depan.' },
      { art: 'kunci', title: 'Gembok dan jam dinding', caption: 'Pak Darto mengunci gudang tepat pukul 22.00. Siapa pun yang masuk setelah itu tidak punya izin.' },
    ],
    tables: {
      akses_gudang: T([N('id', { key: true }), S('nama'), S('jabatan'), S('pintu'), S('jam')], [
        { id: 1, nama: 'Bu Lastri', jabatan: 'Staf gudang', pintu: 'Depan', jam: '07:58' },
        { id: 2, nama: 'Ujang', jabatan: 'Kuli angkut', pintu: 'Belakang', jam: '10:20' },
        { id: 3, nama: 'Pak Darto', jabatan: 'Penjaga', pintu: 'Depan', jam: '18:02' },
        { id: 4, nama: 'Bu Lastri', jabatan: 'Staf gudang', pintu: 'Belakang', jam: '21:15' },
        { id: 5, nama: 'Ujang', jabatan: 'Kuli angkut', pintu: 'Depan', jam: '22:10' },
        { id: 6, nama: 'Yogi', jabatan: 'Sopir pikap', pintu: 'Belakang', jam: '22:37' },
        { id: 7, nama: 'Pak Darto', jabatan: 'Penjaga', pintu: 'Depan', jam: '23:00' },
      ]),
    },
    extra: { jam: ['18:00', '21:00', '22:00'] },
    // Kasus SELECT selesai saat hasil SELECT persis berisi baris ini
    selectGoal: { table: 'akses_gudang', keys: [6] },
    hints: [
      'Mulai dengan SELECT * FROM akses_gudang untuk melihat semua catatan.',
      'Ada dua syarat dari bukti: pintunya Belakang, dan jamnya setelah gudang dikunci. Pakai WHERE untuk syarat pertama dan AND untuk syarat kedua.',
      "Coba: WHERE pintu = 'Belakang' AND jam > '22:00'.",
    ],
    suspects: ['darto', 'lastri', 'ujang', 'yogi'], culprit: 'yogi',
    alibi: {
      darto: 'Pak Darto masuk lewat pintu depan pukul 23.00 untuk ronda, bukan lewat pintu belakang.',
      lastri: 'Bu Lastri memang memakai pintu belakang, tetapi pukul 21.15, sebelum gudang dikunci.',
      ujang: 'Ujang masuk setelah pukul 22.00, tetapi lewat pintu depan. Jejak troli mengarah ke pintu belakang.',
    },
    reason: 'Hanya Yogi yang membuka pintu belakang setelah gudang dikunci, pukul 22.37. Topi kuning di rekaman CCTV miliknya, dan pikapnya dipakai mengangkut karung.',
  },
  {
    id: 'c2', n: 2, kind: 'INSERT', title: 'Nota yang Disembunyikan', place: 'Toko Kopdes', wall: 'toko',
    tools: ['SELECT', 'FROM', 'WHERE', 'AND', 'INSERT'],
    msg: {
      from: 'ratna', subject: 'Kasus 2 · Nota yang disembunyikan',
      body: [
        'Stok pupuk urea, minyak goreng, dan semen di toko berkurang, tetapi penjualannya tidak ada di database. Anehnya, uang setoran setiap kasir cocok dengan catatan.',
        'Si Lup menemukan tiga nota tulisan tangan terselip di bawah laci kasir. Nomornya 118, 119, dan 120, persis nomor yang hilang di tabel nota_penjualan.',
        'Masukkan ketiga nota itu dengan INSERT, sesuai urutan kolom. Setelah itu, rekap kas per shift akan menunjukkan uang shift mana yang kurang. Cari nama kasirnya di tabel setoran_kas.',
      ],
    },
    evidence: [
      { art: 'nota118', title: 'Nota 118', caption: 'Nota tulisan tangan dari bawah laci kasir.' },
      { art: 'nota119', title: 'Nota 119', caption: 'Nota kedua, ditulis dengan pulpen yang sama.' },
      { art: 'nota120', title: 'Nota 120', caption: 'Nota ketiga. Ketiganya bercap shift siang.' },
    ],
    tables: {
      nota_penjualan: T([N('no_nota', { key: true }), S('jam'), S('barang'), N('total', { money: true }), S('shift')], [
        { no_nota: 112, jam: '08:10', barang: 'Beras 5 kg', total: 65000, shift: 'Pagi' },
        { no_nota: 113, jam: '09:15', barang: 'Gula 2 kg', total: 34000, shift: 'Pagi' },
        { no_nota: 114, jam: '10:40', barang: 'Pupuk Urea 1 sak', total: 130000, shift: 'Pagi' },
        { no_nota: 115, jam: '11:50', barang: 'Minyak goreng 2 L', total: 76000, shift: 'Pagi' },
        { no_nota: 116, jam: '12:20', barang: 'Kopi bubuk 1 kg', total: 90000, shift: 'Siang' },
        { no_nota: 117, jam: '12:45', barang: 'Beras 5 kg', total: 65000, shift: 'Siang' },
        { no_nota: 121, jam: '14:55', barang: 'Telur 1 kg', total: 28000, shift: 'Siang' },
        { no_nota: 122, jam: '15:30', barang: 'Gula 1 kg', total: 17000, shift: 'Sore' },
        { no_nota: 123, jam: '16:45', barang: 'Beras 10 kg', total: 130000, shift: 'Sore' },
      ]),
      setoran_kas: T([S('shift', { key: true }), S('kasir'), N('uang_disetor', { money: true })], [
        { shift: 'Pagi', kasir: 'Neng Sinta', uang_disetor: 305000 },
        { shift: 'Siang', kasir: 'Rudi', uang_disetor: 183000 },
        { shift: 'Sore', kasir: 'Bu Endah', uang_disetor: 147000 },
      ]),
    },
    insertOptions: {
      no_nota: ['117', '118', '119', '120', '121'],
      jam: ["'12:45'", "'13:05'", "'13:40'", "'14:10'", "'14:55'"],
      barang: ["'Beras 5 kg'", "'Pupuk Urea 2 sak'", "'Minyak goreng 10 L'", "'Semen 4 sak'", "'Telur 1 kg'"],
      total: ['28000', '65000', '260000', '380000', '600000'],
      shift: ["'Pagi'", "'Siang'", "'Sore'"],
    },
    target: {
      nota_penjualan: { add: [
        { no_nota: 118, jam: '13:05', barang: 'Pupuk Urea 2 sak', total: 260000, shift: 'Siang' },
        { no_nota: 119, jam: '13:40', barang: 'Minyak goreng 10 L', total: 380000, shift: 'Siang' },
        { no_nota: 120, jam: '14:10', barang: 'Semen 4 sak', total: 600000, shift: 'Siang' },
      ] },
    },
    panel: 'rekap',
    hints: [
      'Satu nota = satu baris = satu blok INSERT. Isi nilainya sesuai urutan kolom: no_nota, jam, barang, total, shift.',
      'Buka gambar nota di Barang Bukti, lalu salin angka dan tulisannya ke slot INSERT.',
      'Setelah ketiga nota masuk, lihat Rekap kas. Lalu jalankan: SELECT kasir FROM setoran_kas WHERE shift = \'Siang\'.',
    ],
    suspects: ['sinta', 'rudi', 'endah', 'dadan'], culprit: 'rudi',
    alibi: {
      sinta: 'Kas shift pagi cocok dengan semua notanya. Neng Sinta tidak kekurangan sepeser pun.',
      endah: 'Kas shift sore cocok dengan notanya. Bu Endah baru mulai bertugas pukul 15.00.',
      dadan: 'Kang Dadan hanya mengetik nota yang diserahkan kasir. Ia tidak pernah memegang uang kas.',
    },
    reason: 'Nota 118 sampai 120 terjadi di shift siang. Setelah dicatat, kas shift siang kurang Rp1.240.000. Kasir shift siang hari itu adalah Rudi, dan dialah yang menyembunyikan notanya.',
  },
  {
    id: 'c3', n: 3, kind: 'UPDATE', title: 'Timbangan Gabah Berbohong', place: 'Lantai jemur dan timbangan gabah', wall: 'jemur',
    tools: ['SELECT', 'FROM', 'WHERE', 'AND', 'INSERT', 'UPDATE'],
    msg: {
      from: 'ratna', subject: 'Kasus 3 · Timbangan gabah berbohong',
      body: [
        'Pak Karta, petani anggota kita, protes karena bayaran gabahnya kecil sekali. Untungnya ia memotret layar timbangan setiap kali menyetor.',
        'Bandingkan tiga foto itu dengan tabel setoran_gabah, lalu perbaiki beratnya dengan UPDATE. Ubah satu baris saja setiap kali, pakai WHERE id.',
        'Ingat insiden harga kacau bulan lalu: UPDATE tanpa WHERE mengubah semua baris. Setelah datanya benar, lihat siapa petugas yang mencatat setoran itu.',
      ],
    },
    evidence: [
      { art: 'timbang31', title: 'Foto timbangan setoran 31', caption: 'Difoto Pak Karta saat setoran pertama.' },
      { art: 'timbang34', title: 'Foto timbangan setoran 34', caption: 'Setoran kedua, tiga hari kemudian.' },
      { art: 'timbang37', title: 'Foto timbangan setoran 37', caption: 'Setoran ketiga. Bandingkan dengan angka di tabel.' },
    ],
    tables: {
      setoran_gabah: T([N('id', { key: true }), S('petani'), N('berat_kg', { unit: 'kg' }), S('petugas')], [
        { id: 30, petani: 'Pak Karta', berat_kg: 450, petugas: 'Pak Udin' },
        { id: 31, petani: 'Pak Karta', berat_kg: 470, petugas: 'Asep' },
        { id: 32, petani: 'Bu Imas', berat_kg: 390, petugas: 'Pak Udin' },
        { id: 33, petani: 'Pak Sarna', berat_kg: 505, petugas: 'Pak Udin' },
        { id: 34, petani: 'Pak Karta', berat_kg: 430, petugas: 'Asep' },
        { id: 35, petani: 'Bu Imas', berat_kg: 410, petugas: 'Asep' },
        { id: 36, petani: 'Pak Sarna', berat_kg: 520, petugas: 'Pak Udin' },
        { id: 37, petani: 'Pak Karta', berat_kg: 560, petugas: 'Asep' },
      ]),
    },
    setOptions: { berat_kg: ['430', '470', '480', '520', '560', '610'], petani: ["'Pak Karta'", "'Bu Imas'"], petugas: ["'Pak Udin'", "'Asep'"] },
    target: { setoran_gabah: { set: { 31: { berat_kg: 520 }, 34: { berat_kg: 480 }, 37: { berat_kg: 610 } } } },
    hints: [
      'Bandingkan angka di setiap foto dengan kolom berat_kg pada id yang sama.',
      'Satu foto = satu UPDATE: SET berat_kg = angka di foto, WHERE id = nomor setoran.',
      'Contoh untuk foto pertama: UPDATE setoran_gabah SET berat_kg = 520 WHERE id = 31.',
    ],
    suspects: ['udin', 'asep', 'wati', 'karta'], culprit: 'asep',
    alibi: {
      udin: 'Semua setoran yang ditimbang Pak Udin (id 30, 32, 33, 36) sesuai dengan karcis timbang.',
      wati: 'Bu Wati hanya menyalin angka dari karcis petugas timbang. Karcisnya sudah berisi angka yang salah.',
      karta: 'Pak Karta korban yang melapor. Fotonya justru menjadi bukti utama.',
    },
    reason: 'Ketiga setoran Pak Karta yang beratnya dikurangi 50 kg dicatat oleh Asep. Selisih gabahnya ia jual sendiri ke tengkulak.',
  },
  {
    id: 'c4', n: 4, kind: 'DELETE', title: 'Anggota Hantu Penerima Pupuk', place: 'Kantor administrasi Kopdes', wall: 'kantor',
    tools: ['SELECT', 'FROM', 'WHERE', 'AND', 'INSERT', 'UPDATE', 'DELETE'],
    msg: {
      from: 'ratna', subject: 'Kasus 4 · Anggota hantu penerima pupuk',
      body: [
        'Jatah pupuk subsidi habis sebelum semua petani kebagian. Teh Rina curiga ada nama di tabel anggota yang sebenarnya tidak ada orangnya.',
        'Desa kita hanya punya RT 01 sampai RT 06. Cek dulu dengan SELECT, lalu hapus anggota palsu dengan DELETE dan WHERE.',
        'DELETE tanpa WHERE mengosongkan seluruh tabel, jadi hati-hati. Baris yang terhapus akan ditampilkan merah. Lihat siapa yang mendaftarkan mereka.',
      ],
    },
    evidence: [
      { art: 'lahan', title: 'Alamat RT 09', caption: 'Tim Data mendatangi alamat anggota di RT 09. Yang ada hanya kebun kosong di ujung desa.' },
      { art: 'ktp', title: 'Dua KTP, satu NIK', caption: 'Fotokopi KTP Pak Rahmat memakai NIK yang sama dengan Pak Karta.' },
      { art: 'formulir', title: 'Formulir pendaftaran', caption: 'Tiga formulir anggota baru. Tanda tangan di kolom pendaftar sama persis.' },
    ],
    tables: {
      anggota: T([N('id', { key: true }), S('nama'), N('rt'), S('nik'), S('didaftarkan_oleh')], [
        { id: 1, nama: 'Pak Karta', rt: 2, nik: '3205110101', didaftarkan_oleh: 'Teh Rina' },
        { id: 2, nama: 'Bu Imas', rt: 1, nik: '3205110102', didaftarkan_oleh: 'Teh Rina' },
        { id: 3, nama: 'Pak Sarna', rt: 4, nik: '3205110103', didaftarkan_oleh: 'Pak Hendra' },
        { id: 4, nama: 'Mang Oji', rt: 5, nik: '3205110104', didaftarkan_oleh: 'Teh Rina' },
        { id: 5, nama: 'Bu Enok', rt: 3, nik: '3205110105', didaftarkan_oleh: 'Pak Hendra' },
        { id: 6, nama: 'Pak Dede', rt: 6, nik: '3205110106', didaftarkan_oleh: 'Teh Rina' },
        { id: 7, nama: 'Ceu Popon', rt: 2, nik: '3205110107', didaftarkan_oleh: 'Pak Hendra' },
        { id: 8, nama: 'Pak Tatang', rt: 9, nik: '3205110198', didaftarkan_oleh: 'Pak Hendra' },
        { id: 9, nama: 'Bu Sumi', rt: 9, nik: '3205110199', didaftarkan_oleh: 'Pak Hendra' },
        { id: 10, nama: 'Pak Rahmat', rt: 8, nik: '3205110101', didaftarkan_oleh: 'Pak Hendra' },
      ]),
    },
    extra: { rt: ['7'] },
    target: { anggota: { del: [8, 9, 10] } },
    hints: [
      'Cari dulu anggota yang alamatnya di luar RT 01–06: SELECT * FROM anggota WHERE rt > 6.',
      'Kalau hasilnya sudah tepat 3 baris, ganti SELECT … FROM dengan DELETE FROM. WHERE-nya tetap sama.',
      'Jangan hapus berdasarkan nama pendaftar. Pendaftar yang sama juga mendaftarkan anggota asli.',
    ],
    suspects: ['hendra', 'yuyun', 'joko', 'rina'], culprit: 'hendra',
    alibi: {
      yuyun: 'Bu Yuyun hanya menyalurkan pupuk sesuai daftar yang diberikan kantor.',
      joko: 'Pak Joko mengurus kas, bukan daftar anggota. Namanya tidak ada di kolom didaftarkan_oleh.',
      rina: 'Semua anggota yang didaftarkan Teh Rina adalah warga asli RT 01–06.',
    },
    reason: 'Tiga anggota di RT 08 dan RT 09 tidak pernah ada. Semuanya didaftarkan Pak Hendra, yang lalu mengambil jatah pupuk mereka dan menjualnya kembali.',
  },
];

export const caseById = (id) => CASES.find((c) => c.id === id);

/* ---------------- Manual (buku saku DML) ---------------- */
export const MANUAL = [
  {
    key: 'SELECT', title: 'Bab 1 · SELECT: membaca data', caseN: 1,
    what: 'SELECT mengambil data dari tabel tanpa mengubahnya. Dipakai untuk mencari, mengecek, dan membuktikan.',
    syntax: 'SELECT kolom1, kolom2\nFROM nama_tabel\nWHERE kolom = nilai\n  AND kolom > nilai;',
    parts: [['SELECT', 'kolom yang ingin ditampilkan, atau * untuk semua kolom'], ['FROM', 'tabel tempat data disimpan'], ['WHERE', 'syarat baris yang diambil'], ['AND', 'syarat tambahan; semua syarat harus terpenuhi']],
    example: "SELECT nama, jam\nFROM akses_gudang\nWHERE pintu = 'Depan';",
    exampleNote: 'Menampilkan nama dan jam semua orang yang lewat pintu depan.',
    tips: ['Teks ditulis di antara tanda kutip, misalnya \'Belakang\'. Angka tanpa kutip.', 'Tanda > artinya lebih dari. Untuk jam berformat 22:00, \'22:37\' > \'22:00\'.', 'SELECT tidak pernah mengubah data, jadi aman dicoba berkali-kali.'],
  },
  {
    key: 'INSERT', title: 'Bab 2 · INSERT: menambah baris', caseN: 2,
    what: 'INSERT menambahkan satu baris baru ke tabel. Nilai diisi sesuai urutan kolom.',
    syntax: 'INSERT INTO nama_tabel (kolom1, kolom2, …)\nVALUES (nilai1, nilai2, …);',
    parts: [['INSERT INTO', 'tabel yang ditambah barisnya'], ['(kolom…)', 'urutan kolom yang diisi'], ['VALUES', 'nilai untuk setiap kolom, dengan urutan yang sama']],
    example: "INSERT INTO nota_penjualan (no_nota, jam, barang, total, shift)\nVALUES (124, '17:05', 'Gula 1 kg', 17000, 'Sore');",
    exampleNote: 'Menambah satu nota baru di shift sore.',
    tips: ['INSERT tidak memakai WHERE, karena barisnya belum ada.', 'Kolom kunci (seperti no_nota) tidak boleh kembar. Kalau nomornya sudah ada, database menolak.', 'Satu blok INSERT = satu baris. Tiga nota berarti tiga INSERT.'],
  },
  {
    key: 'UPDATE', title: 'Bab 3 · UPDATE: mengubah nilai', caseN: 3,
    what: 'UPDATE mengubah nilai kolom pada baris yang sudah ada.',
    syntax: 'UPDATE nama_tabel\nSET kolom = nilai_baru\nWHERE kolom_kunci = nilai;',
    parts: [['UPDATE', 'tabel yang diubah'], ['SET', 'kolom dan nilai barunya'], ['WHERE', 'baris mana yang diubah']],
    example: 'UPDATE setoran_gabah\nSET berat_kg = 500\nWHERE id = 30;',
    exampleNote: 'Mengubah berat setoran nomor 30 saja.',
    tips: ['Tanpa WHERE, SEMUA baris ikut berubah. Inilah penyebab insiden harga kacau di Kopdes.', 'Pakai kolom kunci (id) di WHERE supaya hanya satu baris yang kena.', 'Cek dulu dengan SELECT … WHERE yang sama: kalau hasilnya 1 baris, UPDATE-nya juga 1 baris.'],
  },
  {
    key: 'DELETE', title: 'Bab 4 · DELETE: menghapus baris', caseN: 4,
    what: 'DELETE menghapus baris dari tabel. Baris yang terhapus tidak bisa dikembalikan.',
    syntax: 'DELETE FROM nama_tabel\nWHERE syarat;',
    parts: [['DELETE FROM', 'tabel yang barisnya dihapus'], ['WHERE', 'baris mana yang dihapus']],
    example: 'DELETE FROM anggota\nWHERE id = 11;',
    exampleNote: 'Menghapus anggota bernomor 11 saja.',
    tips: ['DELETE tanpa WHERE mengosongkan seluruh tabel.', 'Biasakan menjalankan SELECT dengan WHERE yang sama dulu. Baris yang muncul = baris yang akan terhapus.', 'Pilih syarat yang hanya cocok dengan data palsu, jangan yang ikut mengenai data asli.'],
  },
];

/* ---------------- Pesan ---------------- */
export const INTRO_MSG = {
  id: 'intro', from: 'lup', subject: 'Selamat datang di LupOS',
  body: [
    'Ini komputer Tim Data Kopdes Sukamaju. Mulai hari ini kelompok kalian membantu Bu Ratna membereskan kasus-kasus kecil di koperasi.',
    'Caranya: baca surat kasus di Pesan, pelajari babnya di Manual, periksa gambar di Barang Bukti, lalu susun kueri dari blok di aplikasi Pencarian.',
    'Kalau database sudah benar, aplikasi Penangkapan terbuka. Pilih satu dari empat tersangka. Salah tangkap atau salah ubah data mengurangi skor kasus.',
  ],
};
export const DONE_MSG = (c) => ({
  id: 'done-' + c.id, from: 'bhabin', subject: `Laporan penangkapan kasus ${c.n} diterima`,
  body: [c.reason, c.n < 4 ? 'Terima kasih, Tim Data. Surat kasus berikutnya sudah dikirim Bu Ratna.' : 'Keempat kasus di Kopdes Sukamaju sudah selesai. Terima kasih, Tim Data.'],
});

/* ---------------- Status awal kelompok ---------------- */
export function freshGroup() {
  return {
    v: 3, unlocked: 1, solved: {}, found: {}, stats: {}, db: {}, notes: {}, read: [], seenIntro: false, sfx: true, voice: true, wall: null,
  };
}
export const caseStats = (g, id) => ({ mistakes: 0, wrongArrest: 0, runs: 0, galat: 0, hints: 0, ...(g.stats?.[id] || {}) });
export const scoreOf = (st) => Math.max(40, 100 - 10 * (st.wrongArrest || 0) - 5 * (st.mistakes || 0));
export const totalScore = (g) => Object.values(g.solved || {}).reduce((a, s) => a + (s.score || 0), 0);
