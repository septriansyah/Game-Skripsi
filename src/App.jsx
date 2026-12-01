import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Icons, Lup } from './components/Art';
import { ToastProvider } from './components/ui';
import { MODE } from './lib/db';
import Student from './student/Student';
import Teacher from './teacher/Teacher';
import Admin from './admin/Admin';
import Info from './pages/Info';
import { Wallpaper, DeskIcon, Evidence } from './desk/art';
import './desk/desk.css';

function Landing() {
  return (
    <div className="app">
      <header className="top">
        <span className="logo"><span className="l"><Lup mood="senang" /></span>Kasus<b>QL</b></span>
        <nav className="nav-links" aria-label="Informasi">
          <Link to="/panduan/siswa">Panduan</Link>
          <Link to="/panduan/materi">Tujuan & materi</Link>
        </nav>
        <span className={'mode-pill' + (MODE === 'firebase' ? ' fb' : '')}>{MODE === 'firebase' ? 'Terhubung Firebase' : 'Mode demo'}</span>
      </header>

      <section className="hero">
        <div>
          <span className="label">Kopdes Sukamaju · 4 kasus DML</span>
          <h1>Tangkap pelakunya dengan <span className="mark">kueri</span></h1>
          <p className="lede">Kelompok siswa membuka komputer Tim Data Kopdes, membaca manual, memeriksa barang bukti, lalu menyusun SELECT, INSERT, UPDATE, dan DELETE dari blok untuk menemukan pelaku. Guru memantau progres dan skor setiap kasus.</p>
          <div className="hero-actions">
            <Link className="btn" to="/main">Masuk sebagai siswa</Link>
            <Link className="btn ghost" to="/guru">Dashboard guru</Link>
          </div>
          {MODE === 'demo' && <p className="demo-line" style={{ marginTop: 16, paddingBottom: 0 }}>Mode demo: data tersimpan di browser ini dan tersinkron antar-tab. Buka dashboard guru dan game siswa di dua tab untuk mencoba.</p>}
        </div>
        <div className="pv-monitor" aria-label="Tampilan desktop LupOS">
          <div className="pv-screen">
            <Wallpaper className="desk-wall" mood="senang" />
            <div className="pv-icons">{[['pesan', 'Pesan'], ['manual', 'Manual'], ['bukti', 'Barang Bukti'], ['cari', 'Pencarian'], ['tangkap', 'Penangkapan']].map(([k, l]) => <span key={k}><DeskIcon name={k} size={34} /><small>{l}</small></span>)}</div>
            <div className="pv-win"><div className="oswin-bar"><DeskIcon name="bukti" size={14} /><span>Barang Bukti · kasus 1</span></div><Evidence art="cctv" /></div>
          </div>
        </div>
      </section>

      <section className="howto" aria-label="Panduan singkat">
        <div>
          <span className="label">Untuk siswa</span>
          <h3>Mulai dalam 4 langkah</h3>
          <ol>
            <li>Pilih Masuk sebagai siswa, lalu masukkan kode kelas dari guru</li>
            <li>Baca surat kasus di Pesan dan pelajari babnya di Manual</li>
            <li>Periksa barang bukti, lalu susun kueri dari blok di Pencarian</li>
            <li>Tangkap pelakunya, lalu lanjut ke kasus berikutnya</li>
          </ol>
          <Link to="/panduan/siswa">Panduan lengkap siswa →</Link>
        </div>
        <div>
          <span className="label">Untuk guru</span>
          <h3>Siapkan kelas dalam 4 langkah</h3>
          <ol>
            <li>Buka Dashboard guru, lalu daftar atau masuk dengan email</li>
            <li>Buat kelas dan tampilkan kodenya di proyektor</li>
            <li>Pantau kasus yang sudah diselesaikan setiap kelompok</li>
            <li>Lihat skor per kasus dan unduh rekap CSV</li>
          </ol>
          <Link to="/panduan/guru">Panduan lengkap guru →</Link>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <Icons />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/main" element={<Student />} />
          <Route path="/guru/*" element={<Teacher />} />
          <Route path="/admin/*" element={<Admin />} />
          <Route path="/panduan" element={<Info />} />
          <Route path="/panduan/:tab" element={<Info />} />
        </Routes>
      </HashRouter>
    </ToastProvider>
  );
}
