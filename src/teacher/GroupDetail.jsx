import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { watchGroup, watchEvents, patchGroup, deleteGroup } from '../lib/db';
import { CASES, PEOPLE, freshGroup, caseStats } from '../desk/cases';
import { Lup } from '../components/Art';
import { finalScore, currentLabel, ago, solvedCount, totalOf } from './stats';

const KIND = { run: ['Jalankan', 'ok'], wrong: ['Data salah', 'bad'], galat: ['Galat', 'gal'], hint: ['Petunjuk', 'gal'], arrest: ['Penangkapan', 'ok'] };

export default function GroupDetail({ base = '/guru' }) {
  const { code, gid } = useParams(); const nav = useNavigate();
  const [g, setG] = useState(undefined); const [ev, setEv] = useState([]); const [tab, setTab] = useState('kasus'); const [sure, setSure] = useState('');
  useEffect(() => watchGroup(code, gid, setG), [code, gid]);
  useEffect(() => watchEvents(code, gid, setEv), [code, gid]);
  if (g === undefined) return <Lup size={60} />;
  if (!g) return <p>Kelompok tidak ditemukan. <Link to={base + '/' + code}>Kembali</Link></p>;
  const v3 = g.v === 3; const full = v3 ? { ...freshGroup(), ...g } : freshGroup();
  const reset = async () => { if (sure !== 'reset') { setSure('reset'); return; } await patchGroup(code, gid, { ...freshGroup(), resetAt: Date.now(), updatedAt: Date.now() }); setSure(''); };
  const remove = async () => { if (sure !== 'del') { setSure('del'); return; } await deleteGroup(code, gid); nav(base + '/' + code); };
  const fs = finalScore(g);

  return (
    <>
      <div className="dash-head">
        <div><Link to={base + '/' + code} className="muted" style={{ fontWeight: 500, fontSize: 14 }}>← Kembali ke kelas</Link>
          <span className="label" style={{ display: 'block', marginTop: 6 }}>{currentLabel(g)} · aktif {ago(g.updatedAt)}</span><h2>{g.name}</h2>
          <span className="muted" style={{ fontWeight: 500 }}>{g.members || '–'}</span></div>
        <div className="pe"><div><b>{solvedCount(g)}/4</b><span>Kasus selesai</span></div><div><b>{totalOf(g)}</b><span>Skor total</span></div><div><b>{fs ?? '–'}</b><span>Nilai akhir</span></div></div>
      </div>
      <div className="tabs2" role="tablist">
        {[['kasus', 'Kasus & catatan'], ['log', `Log kueri (${ev.length})`], ['kelola', 'Kelola']].map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>{l}</button>)}
      </div>

      {tab === 'kasus' && (
        <div className="info-body" style={{ maxWidth: 'none' }}>
          {CASES.map((c) => {
            const st = caseStats(full, c.id); const sv = full.solved?.[c.id];
            const status = sv ? `Selesai · skor ${sv.score}` : c.n <= full.unlocked ? 'Sedang dikerjakan' : 'Belum terbuka';
            return (
              <div className="card" key={c.id}>
                <div className="row" style={{ justifyContent: 'space-between' }}>
                  <b style={{ fontWeight: 600 }}>Kasus {c.n} · {c.title} <span className="muted" style={{ fontWeight: 500 }}>({c.kind})</span></b>
                  <span className={'chip' + (sv ? ' done' : '')}>{status}</span>
                </div>
                <div className="row" style={{ gap: 16, fontSize: 14 }}>
                  <span>Kueri dijalankan: <b>{st.runs}</b></span><span>Galat: <b>{st.galat}</b></span><span>Kesalahan data: <b>{st.mistakes}</b></span><span>Salah tangkap: <b>{st.wrongArrest}</b></span><span>Petunjuk: <b>{st.hints}</b></span>
                  {sv && <span>Pelaku: <b>{PEOPLE[c.culprit].name}</b></span>}
                </div>
                <div><span className="label">Catatan kelompok</span><p style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{full.notes?.[c.id] || <span className="muted">Belum ada catatan.</span>}</p></div>
              </div>
            );
          })}
          <p className="muted" style={{ fontSize: 13 }}>Skor kasus = 100 − 10 × salah tangkap − 5 × kesalahan data, minimal 40. Nilai akhir = rata-rata skor kasus yang sudah selesai.</p>
        </div>
      )}

      {tab === 'log' && (
        <div className="card"><div className="timeline">
          {ev.length === 0 && <span className="muted" style={{ fontWeight: 500 }}>Belum ada aktivitas.</span>}
          {ev.map((e, i) => { const [lbl, cls] = KIND[e.type] || [e.type, '']; const c = CASES.find((x) => x.id === e.case); return (
            <div className="tl" key={i}><span className="t">{new Date(e.at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span><span className={'k ' + (e.type === 'arrest' && !e.ok ? 'bad' : cls)}>{lbl}</span>
              <div><b>{c ? `Kasus ${c.n}` : ''}</b>{e.title ? ` · ${e.title}` : ''}{e.who ? ` · ${e.who}${e.ok ? ' (benar)' : ' (salah)'}` : ''}{e.aff !== undefined ? ` · ${e.aff} baris` : ''}{e.sql && <code>{e.sql}</code>}</div></div>); })}
        </div></div>
      )}

      {tab === 'kelola' && (
        <div className="card" style={{ maxWidth: 560 }}>
          <b style={{ fontWeight: 600 }}>Kelola kelompok</b>
          <p className="muted" style={{ fontSize: 14 }}>Reset mengembalikan kelompok ke Kasus 1 dengan skor kosong. Hapus menghilangkan kelompok dari kelas.</p>
          <div className="row">
            <button className="btn ghost sm" type="button" onClick={reset}>{sure === 'reset' ? 'Yakin reset? Ketuk lagi' : 'Reset progres kelompok'}</button>
            <button className={'btn sm ' + (sure === 'del' ? 'blood' : 'ghost')} type="button" onClick={remove}>{sure === 'del' ? 'Yakin hapus? Ketuk lagi' : 'Hapus kelompok'}</button>
          </div>
        </div>
      )}
    </>
  );
}
