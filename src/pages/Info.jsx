import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Lup } from '../components/Art';
import { GuideSteps, MateriCards, Glossary } from '../components/Guide';
import { GUIDE_STUDENT, GUIDE_TEACHER, TEACHER_FLOW, OBJECTIVES, SCORING } from '../game/guide';
import { CASES } from '../desk/cases';
import { DeskIcon } from '../desk/art';
import '../desk/desk.css';

const TABS = [
  ['siswa', 'Panduan siswa'],
  ['guru', 'Panduan guru'],
  ['materi', 'Tujuan & materi'],
];

const ICONS = [
  ['pesan', 'Pesan', 'Surat kasus dari Bu Ratna dan laporan dari Pak Bhabin. Ada tombol Dengarkan untuk suara narasi.'],
  ['data', 'Data Mentah', 'Isi lengkap tabel kasus. Terbuka otomatis di awal setiap kasus supaya dibaca dulu.'],
  ['manual', 'Manual', 'Buku saku DML: SELECT, INSERT, UPDATE, DELETE. Bab terbuka sesuai kasus.'],
  ['bukti', 'Barang Bukti', 'Tiga gambar petunjuk untuk kasus yang sedang dibuka.'],
  ['cari', 'Pencarian', 'Tempat menyusun dan menjalankan kueri dari blok.'],
  ['catatan', 'Catatan', 'Temuan dan kesimpulan kelompok. Guru bisa membacanya.'],
  ['tangkap', 'Penangkapan', 'Pilih satu dari empat tersangka. Terbuka setelah database kasus benar.'],
  ['peringkat', 'Peringkat', 'Skor kelompok dibandingkan kelompok lain di kelas.'],
  ['atur', 'Pengaturan', 'Efek suara, suara narasi, latar desktop, dan tombol keluar.'],
];

function Siswa() {
  return (
    <>
      <div className="fb"><Lup mood="senang" /><div><b>Untuk kelompok siswa.</b> Kelompokmu menjadi Tim Data Kopdes Sukamaju dan menyelesaikan empat kasus kecil dengan perintah SQL. Baca langkah di bawah sebelum mulai. Pesan pembuka dari Si Lup juga muncul saat kelompokmu pertama kali masuk.</div></div>
      <GuideSteps steps={GUIDE_STUDENT} />
      <div className="card">
        <h3>Aplikasi di desktop LupOS</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Ikon</th><th>Aplikasi</th><th>Gunanya</th></tr>
          {ICONS.map(([k, n, d]) => <tr key={k}><td style={{ width: 56 }}><DeskIcon name={k} size={36} /></td><td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{n}</td><td>{d}</td></tr>)}
        </tbody></table></div>
      </div>
      <div className="row"><Link className="btn" to="/main">Masuk sebagai siswa</Link></div>
    </>
  );
}

function Guru() {
  return (
    <>
      <div className="fb"><Lup mood="senang" /><div><b>Untuk Bapak/Ibu guru.</b> Siswa bekerja dalam kelompok di desktop LupOS dan menyelesaikan empat kasus secara berurutan. Dashboard guru dipakai untuk memantau progres dan melihat skor setiap kasus yang sudah dijawab.</div></div>
      <GuideSteps steps={GUIDE_TEACHER} />
      <div className="card">
        <h3>Empat kasus</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Kasus</th><th>Judul</th><th>Perintah</th><th>Latar</th></tr>
          {CASES.map((c) => <tr key={c.id}><td className="no">{c.n}</td><td>{c.title}</td><td><code>{c.kind}</code></td><td>{c.place}</td></tr>)}
        </tbody></table></div>
      </div>
      <div className="card">
        <h3>Contoh alur satu pertemuan (2 × 45 menit)</h3>
        <div className="lk-wrap"><table className="lk"><tbody>
          <tr><th>Tahap</th><th>Kegiatan</th></tr>
          {TEACHER_FLOW.map(([a, b]) => <tr key={a}><td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{a}</td><td>{b}</td></tr>)}
        </tbody></table></div>
      </div>
      <div className="card">
        <h3>Penilaian otomatis</h3>
        <ul className="plain">{SCORING.map((x) => <li key={x}>{x}</li>)}</ul>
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
        <p className="muted" style={{ fontWeight: 500 }}>Setelah menyelesaikan keempat kasus, peserta didik mampu:</p>
        <ol className="plain num">{OBJECTIVES.map((o) => <li key={o}>{o}</li>)}</ol>
      </div>
      <div className="card"><h3>Ringkasan materi DML</h3><MateriCards /></div>
      <div className="card"><h3>Tabel yang dipakai di kasus</h3>
        {CASES.map((c) => Object.entries(c.tables).map(([t, x]) => <pre key={t} className="code">{`${t} (  -- kasus ${c.n}\n` + x.cols.map((col) => `  ${col.n.padEnd(17)}${col.t === 'num' ? 'INT ' : 'TEXT'}${col.key ? ' PRIMARY KEY' : ''}`).join(',\n') + '\n)'}</pre>))}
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
      <div className="dash-head"><div><span className="label">KasusQL · Manipulasi data (DML)</span><h2>Panduan penggunaan</h2></div></div>
      <div className="tabs2" role="tablist" aria-label="Bagian panduan">
        {TABS.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={cur === k} onClick={() => nav('/panduan/' + k)}>{l}</button>)}
      </div>
      <div className="info-body" role="tabpanel"><Body /></div>
    </div>
  );
}
