import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Lup } from '../components/Art';
import { GuideSteps, MateriCards, Glossary } from '../components/Guide';
import { GUIDE_STUDENT, GUIDE_TEACHER, TEACHER_FLOW, OBJECTIVES } from '../game/guide';
import { PHASES } from '../game/data';

const TABS = [
  ['siswa', 'Panduan siswa'],
  ['guru', 'Panduan guru'],
  ['materi', 'Tujuan & materi'],
];

function Siswa() {
  return (
    <>
      <div className="fb"><Lup mood="senang" /><div><b>Untuk kelompok siswa.</b> Kamu dan kelompokmu akan memperbaiki database Gerai Kopdes yang kacau. Baca langkah di bawah sebelum mulai. Panduan ini juga muncul otomatis saat kelompokmu pertama kali masuk, dan bisa dibuka lagi dari tombol <b>Panduan</b> di bagian atas layar.</div></div>
      <GuideSteps steps={GUIDE_STUDENT} />
      <div className="card">
        <h3>Arti tanda di layar</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Tanda</th><th>Artinya</th></tr>
          <tr><td><span className="legend-pin cur"><svg><use href="#i-glass" /></svg></span></td><td>Langkah yang sedang dikerjakan. Ketuk untuk membuka.</td></tr>
          <tr><td><span className="legend-pin done"><svg><use href="#i-check" /></svg></span></td><td>Langkah sudah selesai. Bisa dibuka lagi untuk dilihat.</td></tr>
          <tr><td><span className="legend-pin lock"><svg><use href="#i-lock" /></svg></span></td><td>Terkunci: selesaikan langkah sebelumnya atau tunggu guru membuka fasenya.</td></tr>
          <tr><td><span className="legend-pin boss"><svg><use href="#i-skull" /></svg></span></td><td>Misi Akhir di database asli. Tidak ada mode uji coba.</td></tr>
          <tr><td><svg className="legend-ic"><use href="#i-star" /></svg> XP · <svg className="legend-ic"><use href="#i-print" /></svg> Sidik jari</td><td>Poin yang terkumpul dan sisa nyawa. Hasil salah mengurangi 1 sidik jari.</td></tr>
        </tbody></table></div>
      </div>
      <div className="row"><Link className="btn" to="/main">Masuk sebagai siswa</Link></div>
    </>
  );
}

function Guru() {
  return (
    <>
      <div className="fb"><Lup mood="senang" /><div><b>Untuk Bapak/Ibu guru.</b> Aplikasi ini mengikuti sintaks Problem Based Learning 5 fase. Guru membuka fase satu per satu, memantau kelompok secara langsung, lalu memberi nilai dan catatan.</div></div>
      <GuideSteps steps={GUIDE_TEACHER} />
      <div className="card">
        <h3>Contoh alur satu pertemuan (2 × 45 menit)</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Tahap</th><th>Kegiatan guru</th></tr>
          {TEACHER_FLOW.map(([a, b]) => <tr key={a}><td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{a}</td><td>{b}</td></tr>)}
        </tbody></table></div>
      </div>
      <div className="card">
        <h3>Fase dan aktivitas LKPD</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Fase</th><th>Nama fase</th><th>LKPD</th></tr>
          {PHASES.map((p) => <tr key={p.n}><td className="no">{p.n}</td><td>{p.name}</td><td>{p.act}</td></tr>)}
        </tbody></table></div>
      </div>
      <div className="card">
        <h3>Penilaian</h3>
        <ul className="plain">
          <li><b>Aktivitas 1–6:</b> diisi guru (0–100) di halaman detail kelompok.</li>
          <li><b>Nilai misi (otomatis):</b> 100 − 5 × jumlah hasil salah, minimal 40, muncul setelah Misi Akhir selesai.</li>
          <li><b>Nilai akhir:</b> rata-rata dari semua nilai yang sudah ada. Unduh lewat tombol "Unduh nilai (CSV)".</li>
        </ul>
      </div>
      <div className="demo-note">Saran: guru dan siswa memakai perangkat atau profil browser yang berbeda, karena akun guru dan akun kelompok siswa tidak bisa aktif bersamaan di satu browser.</div>
      <div className="row"><Link className="btn night" to="/guru">Masuk sebagai guru</Link></div>
    </>
  );
}

function Materi() {
  return (
    <>
      <div className="card">
        <h3>Tujuan pembelajaran</h3>
        <p className="muted" style={{ fontWeight: 500 }}>Setelah menyelesaikan Kasus 2, peserta didik mampu:</p>
        <ol className="plain num">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ol>
      </div>
      <div className="card"><h3>Ringkasan materi DML</h3><MateriCards /></div>
      <div className="card"><h3>Tabel yang dipakai: produk</h3>
        <pre className="schema">{'produk (\n  id        INT PRIMARY KEY,\n  nama      VARCHAR(50),\n  kategori  VARCHAR(20),   -- \'Elektronik\' / \'Alat Tani\'\n  harga     INT,           -- rupiah\n  stok      INT\n)'}</pre>
      </div>
      <div className="card"><h3>Glosarium</h3><Glossary /></div>
    </>
  );
}

export default function Info() {
  const { tab = 'siswa' } = useParams(); const nav = useNavigate();
  const cur = TABS.find(([k]) => k === tab) ? tab : 'siswa';
  useEffect(() => { window.scrollTo(0, 0); }, [cur]);
  const Body = { siswa: Siswa, guru: Guru, materi: Materi }[cur];
  return (
    <div className="app">
      <header className="top">
        <Link className="logo" to="/" style={{ textDecoration: 'none' }}><span className="l"><Lup mood="senang" /></span>Kasus<b>QL</b></Link>
        <span className="chip" style={{ '--c': 'var(--night)' }}>Panduan & informasi</span>
        <Link className="btn ghost sm" to="/">Beranda</Link>
      </header>
      <div className="dash-head"><div><span className="label">Kasus 2 · Manipulasi data (DML)</span><h2>Panduan penggunaan</h2></div></div>
      <div className="tabs2" role="tablist" aria-label="Bagian panduan">
        {TABS.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={cur === k} onClick={() => nav('/panduan/' + k)}>{l}</button>)}
      </div>
      <div className="info-body" role="tabpanel"><Body /></div>
    </div>
  );
}
