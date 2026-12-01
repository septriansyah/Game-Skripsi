import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { watchClass, watchGroups, updateClass } from '../lib/db';
import { CASES, caseStats } from '../desk/cases';
import { Lup } from '../components/Art';
import { Modal } from '../components/ui';
import { isLive, ago, currentLabel, finalScore, toCSV, solvedCount, caseScore, totalOf, mistakesOf, wrongArrestsOf } from './stats';
import { Leaderboard, rankGroups } from '../components/Guide';

function Bars({ rows, color = '#3B6FE0', max, suffix = '' }) {
  const m = max || Math.max(1, ...rows.map((r) => r.v));
  return <div className="bars">{rows.map((r) => (
    <div className="bar-row" key={r.label} title={`${r.label}: ${r.v}${suffix}`}>
      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.label}</span>
      <div className="track"><div className="fill" style={{ width: `${(r.v / m) * 100}%`, '--c': r.c || color }} /></div>
      <span className="v">{r.v}{suffix}</span>
    </div>))}</div>;
}

export default function ClassView({ base = '/guru', backLabel = 'Kelas saya' }) {
  const { code } = useParams(); const nav = useNavigate();
  const [cls, setCls] = useState(undefined); const [groups, setGroups] = useState([]);
  const [proj, setProj] = useState(false); const [projView, setProjView] = useState('code'); const [, tick] = useState(0);
  useEffect(() => watchClass(code, setCls), [code]);
  useEffect(() => watchGroups(code, setGroups), [code]);
  useEffect(() => { const i = setInterval(() => tick((x) => x + 1), 30000); return () => clearInterval(i); }, []);

  const s = useMemo(() => {
    const n = groups.length;
    const avgSolved = n ? (groups.reduce((a, g) => a + solvedCount(g), 0) / n).toFixed(1).replace('.', ',') : '0';
    const finals = groups.map(finalScore).filter((x) => x !== null);
    const avgScore = finals.length ? Math.round(finals.reduce((a, b) => a + b, 0) / finals.length) : null;
    const mistakes = groups.reduce((a, g) => a + mistakesOf(g), 0);
    const wrongs = groups.reduce((a, g) => a + wrongArrestsOf(g), 0);
    const perCase = CASES.map((c) => ({ label: `Kasus ${c.n} · ${c.kind}`, v: groups.filter((g) => g.v === 3 && g.solved?.[c.id]).length }));
    const hard = CASES.map((c) => ({ label: `Kasus ${c.n} · ${c.kind}`, v: groups.reduce((a, g) => a + (g.v === 3 ? caseStats(g, c.id).mistakes + caseStats(g, c.id).wrongArrest : 0), 0) }));
    return { n, avgSolved, avgScore, mistakes, wrongs, perCase, hard };
  }, [groups]);

  // Papan peringkat disimpan ke dokumen kelas agar bisa dibaca siswa.
  const board = useMemo(() => rankGroups(groups), [groups]);
  useEffect(() => {
    if (!cls) return;
    if (JSON.stringify(cls.board || []) === JSON.stringify(board)) return;
    const t = setTimeout(() => { updateClass(code, { board }).catch(() => {}); }, 800);
    return () => clearTimeout(t);
  }, [board, cls, code]);

  if (cls === undefined) return <Lup size={60} />;
  if (cls === null) return <p>Kelas tidak ditemukan. <Link to={base}>Kembali</Link></p>;
  const exportCSV = () => { const b = new Blob([toCSV(cls, groups)], { type: 'text/csv;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `Nilai-KasusQL-${cls.name.replace(/[^\w-]+/g, '_')}.csv`; document.body.appendChild(a); a.click(); a.remove(); };
  const sorted = [...groups].sort((a, b) => totalOf(b) - totalOf(a) || (a.name || '').localeCompare(b.name || ''));

  return (
    <>
      <div className="dash-head">
        <div><Link to={base} className="muted" style={{ fontWeight: 500, fontSize: 14 }}>← {backLabel}</Link><span className="label" style={{ display: 'block', marginTop: 6 }}>KasusQL · 4 kasus DML di Kopdes Sukamaju</span><h2>{cls.name}</h2></div>
        <div className="row"><div className="code-big" aria-label="Kode kelas">{cls.code}</div><button className="btn ghost sm" type="button" onClick={() => { setProjView('code'); setProj(true); }}>Tampilkan di proyektor</button><Link className="btn ghost sm" to="/panduan/guru">Panduan guru</Link><button className="btn sm" type="button" onClick={exportCSV} disabled={!groups.length}>Unduh nilai (CSV)</button></div>
      </div>

      <div className="kpis">
        <div className="kpi"><span>Kelompok</span><b>{s.n}</b><small>{groups.filter(isLive).length} aktif sekarang</small></div>
        <div className="kpi"><span>Rata-rata kasus selesai</span><b>{s.avgSolved}</b><small>dari 4 kasus</small></div>
        <div className="kpi"><span>Rata-rata nilai</span><b>{s.avgScore ?? '–'}</b><small>dari kasus yang sudah dijawab</small></div>
        <div className="kpi"><span>Kesalahan data · salah tangkap</span><b>{s.mistakes} · {s.wrongs}</b><small>total kelas</small></div>
      </div>

      <div className="dash-grid">
        <div className="card"><b style={{ fontWeight: 600 }}>Kelompok yang menyelesaikan tiap kasus</b><Bars rows={s.perCase} max={Math.max(1, s.n)} color="#2DB36B" /></div>
        <div className="card"><b style={{ fontWeight: 600 }}>Kasus paling banyak salah</b><span className="muted" style={{ fontSize: 13, fontWeight: 500 }}>Kesalahan data ditambah salah tangkap.</span><Bars rows={s.hard} color="#E0474C" suffix="×" /></div>
      </div>

      <div className="card" style={{ marginBottom: 18 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}><b style={{ fontWeight: 600 }}>Papan peringkat</b><button className="btn ghost sm" type="button" onClick={() => { setProjView('rank'); setProj(true); }} disabled={!groups.length}>Tampilkan peringkat di proyektor</button></div>
        <span className="muted" style={{ fontSize: 13, fontWeight: 500 }}>Urut berdasarkan skor total. Peringkat ini juga tampil di aplikasi Peringkat siswa selama dashboard ini terbuka.</span>
        <Leaderboard rows={board.slice(0, 10)} empty="Belum ada kelompok." />
      </div>

      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}><b style={{ fontWeight: 600 }}>Kelompok ({groups.length})</b><span className="muted" style={{ fontSize: 13, fontWeight: 500 }}>Diperbarui langsung. Klik baris untuk melihat catatan dan log kueri.</span></div>
        {groups.length === 0 ? <p className="muted" style={{ fontWeight: 500 }}>Belum ada kelompok. Minta siswa memilih "Masuk sebagai siswa" lalu memasukkan kode <b>{cls.code}</b>.</p> : (
          <div className="lk-wrap"><table className="gtable"><thead><tr><th>Kelompok</th><th>Sedang mengerjakan</th>{CASES.map((c) => <th key={c.id} style={{ textAlign: 'right' }} title={c.title}>K{c.n}</th>)}<th style={{ textAlign: 'right' }}>Total</th><th style={{ textAlign: 'right' }}>Nilai</th><th>Aktivitas</th></tr></thead>
            <tbody>{sorted.map((g) => (
              <tr key={g.id} className="click" onClick={() => nav(`${base}/${code}/${g.id}`)} tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && nav(`${base}/${code}/${g.id}`)}>
                <td><b>{g.name}</b><div className="muted" style={{ fontSize: 12, fontWeight: 500 }}>{g.members || '–'}</div></td>
                <td style={{ fontWeight: 500, fontSize: 14 }}>{currentLabel(g)}</td>
                {CASES.map((c) => <td key={c.id} className="num">{caseScore(g, c.id) ?? '–'}</td>)}
                <td className="num">{totalOf(g)}</td>
                <td className="num">{finalScore(g) ?? '–'}</td>
                <td style={{ whiteSpace: 'nowrap', fontSize: 13, fontWeight: 500 }}><span className={'dot' + (isLive(g) ? ' live' : '')} />{ago(g.updatedAt)}</td>
              </tr>))}</tbody></table></div>
        )}
      </div>

      {proj && (
        <Modal tone="info" wide={projView === 'rank'} onClose={() => setProj(false)}>
          {projView === 'rank' ? <>
            <span className="label">Papan peringkat · {cls.name}</span>
            <h3>Tim Data terbaik</h3>
            <div style={{ width: '100%', textAlign: 'left' }}><Leaderboard big rows={board.slice(0, 10)} /></div>
          </> : <>
            <span className="label">Masuk lewat "Masuk sebagai siswa"</span>
            <div style={{ font: '500 clamp(56px,12vw,110px)/1 var(--f-code)', letterSpacing: '.12em' }}>{cls.code}</div>
            <p>{cls.name}</p>
          </>}
          <div className="btns">
            <button className="btn ghost" type="button" onClick={() => setProjView(projView === 'rank' ? 'code' : 'rank')}>{projView === 'rank' ? 'Tampilkan kode kelas' : 'Tampilkan peringkat'}</button>
            <button className="btn" type="button" onClick={() => setProj(false)}>Tutup</button>
          </div>
        </Modal>
      )}
    </>
  );
}
