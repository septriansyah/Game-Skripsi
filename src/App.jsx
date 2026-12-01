import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Icons, Lup } from './components/Art';
import { ToastProvider } from './components/ui';
import { MODE } from './lib/db';
import Student from './student/Student';
import Teacher from './teacher/Teacher';
import Admin from './admin/Admin';
import Info from './pages/Info';
import Memo from './student/Memo';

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
          <span className="label">Kasus 2 · Manipulasi data (DML)</span>
          <h1>Harga <span className="mark">kacau</span> di Gerai Kopdes</h1>
          <p className="lede">Satu perintah UPDATE tanpa WHERE membuat semua harga jadi Rp9.000.000. Kelompok siswa menyelidiki dan memperbaikinya dengan SELECT, INSERT, UPDATE, dan DELETE dalam lima fase LKPD, sementara guru memantau dari dashboard.</p>
          <div className="hero-actions">
            <Link className="btn" to="/main">Masuk sebagai siswa</Link>
            <Link className="btn ghost" to="/guru">Dashboard guru</Link>
          </div>
          {MODE === 'demo' && <p className="demo-line" style={{ marginTop: 16, paddingBottom: 0 }}>Mode demo: data tersimpan di browser ini dan tersinkron antar-tab. Buka dashboard guru dan game siswa di dua tab untuk mencoba.</p>}
        </div>
        <div className="hero-desk" aria-label="Memo insiden dari Kopdes">
          <span className="pin-dot" aria-hidden="true" />
          <Memo />
        </div>
      </section>

      <section className="howto" aria-label="Panduan singkat">
        <div>
          <span className="label">Untuk siswa</span>
          <h3>Mulai dalam 4 langkah</h3>
          <ol>
            <li>Pilih Masuk sebagai siswa, lalu masukkan kode kelas dari guru</li>
            <li>Isi nama kelompok dan anggota, satu perangkat untuk satu kelompok</li>
            <li>Ikuti pin di papan penyelidikan dari Fase 1 sampai Fase 5</li>
            <li>Susun kueri dari blok, jalankan, lalu kumpulkan XP dan lencana</li>
          </ol>
          <Link to="/panduan/siswa">Panduan lengkap siswa →</Link>
        </div>
        <div>
          <span className="label">Untuk guru</span>
          <h3>Siapkan kelas dalam 4 langkah</h3>
          <ol>
            <li>Buka Dashboard guru, lalu daftar atau masuk dengan email</li>
            <li>Buat kelas dan tampilkan kodenya di proyektor</li>
            <li>Buka fase satu per satu di Kendali fase</li>
            <li>Pantau progres, beri nilai, dan unduh rekap CSV</li>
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
