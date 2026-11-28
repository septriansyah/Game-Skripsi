import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Icons, Lup } from './components/Art';
import { ToastProvider } from './components/ui';
import { MODE } from './lib/db';
import Student from './student/Student';
import Teacher from './teacher/Teacher';
import Admin from './admin/Admin';
import Info from './pages/Info';

function Landing() {
  return (
    <div className="app">
      <header className="top"><span className="logo"><span className="l"><Lup mood="senang" /></span>Kasus<b>QL</b></span><span className={'mode-pill' + (MODE === 'firebase' ? ' fb' : '')}>{MODE === 'firebase' ? 'Terhubung Firebase' : 'Mode demo'}</span></header>
      <div className="landing">
        <div>
          <span className="label">Kasus 2 · Manipulasi data (DML)</span>
          <h1>Harga kacau di <em>Gerai Kopdes</em>.</h1>
          <p className="lede">Satu perintah UPDATE tanpa WHERE membuat semua harga jadi Rp9.000.000. Kelompok siswa menyelidiki dan memperbaikinya dengan INSERT, UPDATE, DELETE, dan SELECT, mengikuti lima fase LKPD. Guru memantau semuanya secara langsung.</p>
          <div className="landing-links">
            <Link className="btn lamp sm" to="/panduan/siswa">Panduan penggunaan</Link>
            <Link className="btn ghost sm" to="/panduan/materi">Tujuan & materi</Link>
            <Link className="btn ghost sm" to="/panduan/gbl">Indikator GBL</Link>
            <Link className="btn ghost sm" to="/panduan/tentang">Tentang & kredit</Link>
          </div>
          {MODE === 'demo' && <div className="demo-note" style={{ marginTop: 16 }}>Mode demo aktif: data tersimpan di browser ini dan tersinkron antar-tab. Buka dashboard guru di satu tab dan game siswa di tab lain untuk mencoba.</div>}
        </div>
        <div className="role-cards">
          <Link className="role" to="/main"><span className="ic" style={{ '--c': 'var(--lamp)' }}><Lup size={48} /></span><span><b>Saya siswa</b><span>Masuk dengan kode kelas dan nama kelompok.</span></span></Link>
          <Link className="role" to="/guru"><span className="ic" style={{ '--c': 'var(--night)' }}><svg width="40" height="40"><use href="#i-teacher" /></svg></span><span><b>Saya guru</b><span>Buat kelas, atur fase, pantau progres, beri nilai.</span></span></Link>
        </div>
      </div>
      <div className="quick">
        <div className="card">
          <span className="label">Panduan singkat · siswa</span>
          <h3>Mulai dalam 4 langkah</h3>
          <ol>
            <li>Pilih <b>Saya siswa</b>, masukkan kode kelas dari guru.</li>
            <li>Isi nama kelompok dan anggota (1 perangkat = 1 kelompok).</li>
            <li>Ikuti pin di papan penyelidikan dari Fase 1 sampai 5.</li>
            <li>Susun kueri dari blok, jalankan, dan kumpulkan XP serta lencana.</li>
          </ol>
          <Link className="muted" style={{ fontWeight: 800, fontSize: 14 }} to="/panduan/siswa">Panduan lengkap siswa →</Link>
        </div>
        <div className="card">
          <span className="label">Panduan singkat · guru</span>
          <h3>Siapkan kelas dalam 4 langkah</h3>
          <ol>
            <li>Pilih <b>Saya guru</b>, daftar atau masuk dengan email.</li>
            <li>Buat kelas, lalu tampilkan kodenya di proyektor.</li>
            <li>Buka fase satu per satu di <b>Kendali fase</b>.</li>
            <li>Pantau progres, beri nilai, dan unduh rekap CSV.</li>
          </ol>
          <Link className="muted" style={{ fontWeight: 800, fontSize: 14 }} to="/panduan/guru">Panduan lengkap guru →</Link>
        </div>
      </div>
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
