import React, { useState } from 'react';
import { Lup } from './Art';
import { Modal } from './ui';
import { GUIDE_STUDENT, MATERI, GLOSSARY } from '../game/guide';

export function GuideSteps({ steps }) {
  return (
    <ol className="guide-grid">
      {steps.map((s, i) => (
        <li key={s.t} className="gstep">
          <span className="gnum">{i + 1}</span>
          <div><b>{s.t}</b><p>{s.d}</p></div>
        </li>
      ))}
    </ol>
  );
}

// Panduan bermain yang tampil otomatis saat kelompok pertama kali masuk, dan bisa dibuka lagi dari tombol "Panduan".
export function StudentGuideModal({ onClose }) {
  const [i, setI] = useState(0);
  const s = GUIDE_STUDENT[i]; const last = i === GUIDE_STUDENT.length - 1;
  return (
    <Modal tone="info" wide onClose={onClose}>
      <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
        <span className="label">Panduan bermain · {i + 1}/{GUIDE_STUDENT.length}</span>
        <button className="x-btn" type="button" onClick={onClose} aria-label="Tutup panduan">×</button>
      </div>
      <div className="gmodal">
        <span className="gicon"><svg><use href={'#' + s.ic} /></svg></span>
        <div><h3>{s.t}</h3><p>{s.d}</p></div>
      </div>
      <div className="dots" aria-hidden="true">{GUIDE_STUDENT.map((_, k) => <i key={k} className={k < i ? 'done' : k === i ? 'on' : ''} />)}</div>
      <div className="btns">
        <button className="btn ghost" type="button" onClick={() => (i ? setI(i - 1) : onClose())}>{i ? 'Sebelumnya' : 'Lewati'}</button>
        <button className="btn" type="button" onClick={() => (last ? onClose() : setI(i + 1))}>{last ? 'Mulai bermain' : 'Lanjut'}</button>
      </div>
    </Modal>
  );
}

export function MateriCards() {
  return (
    <div className="materi">
      {MATERI.map((m) => (
        <article key={m.k} className="mcard">
          <span className={'blk ' + m.c}><span className="kw">{m.k}</span></span>
          <p><b>{m.what}</b></p>
          <pre>{m.sql}</pre>
          <p className="muted">{m.note}</p>
        </article>
      ))}
    </div>
  );
}

export function Glossary() {
  return (
    <div className="lk-wrap"><table className="lk"><tbody>
      <tr><th>Istilah</th><th>Arti</th></tr>
      {GLOSSARY.map(([a, b]) => <tr key={a}><td style={{ fontWeight: 600, whiteSpace: 'nowrap' }}>{a}</td><td>{b}</td></tr>)}
    </tbody></table></div>
  );
}

export function MateriModal({ onClose }) {
  return (
    <Modal tone="info" wide onClose={onClose}>
      <div className="row" style={{ justifyContent: 'space-between', width: '100%' }}>
        <span className="label">Kartu materi · DML</span>
        <button className="x-btn" type="button" onClick={onClose} aria-label="Tutup materi">×</button>
      </div>
      <div style={{ textAlign: 'left', width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <MateriCards />
        <Glossary />
      </div>
      <div className="btns"><button className="btn" type="button" onClick={onClose}>Kembali ke penyelidikan</button></div>
    </Modal>
  );
}

// Papan peringkat. rows: [{ id, name, xp, done, badges }]
export function Leaderboard({ rows, me, big, empty = 'Belum ada kelompok.' }) {
  if (!rows || !rows.length) return <span className="muted" style={{ fontWeight: 500, fontSize: 14 }}>{empty}</span>;
  return (
    <ol className={'lb' + (big ? ' big' : '')}>
      {rows.map((r, i) => (
        <li key={r.id} className={(r.id === me ? 'me ' : '') + (i < 3 ? 'top' + (i + 1) : '')}>
          <span className="rk">{i + 1}</span>
          <span className="nm">{r.name}{r.id === me && <small> (kamu)</small>}</span>
          <span className="st sn" title="Langkah selesai">{r.done}/9</span>
          <span className="st" title="Lencana"><svg><use href="#i-badge" /></svg>{r.badges}</span>
          <span className="xp"><svg><use href="#i-star" /></svg>{r.xp}</span>
        </li>
      ))}
    </ol>
  );
}

export function rankGroups(groups) {
  return groups
    .map((g) => ({ id: g.id, name: g.name || 'Kelompok', xp: g.xp || 0, done: (g.done || []).length, badges: (g.badges || []).length, at: g.updatedAt || 0 }))
    .sort((a, b) => b.xp - a.xp || b.done - a.done || b.badges - a.badges || a.name.localeCompare(b.name))
    .map(({ at, ...r }) => r); // eslint-disable-line no-unused-vars
}

export function LupHello({ text }) {
  return <div className="fb" style={{ alignItems: 'center' }}><Lup mood="senang" /><div>{text}</div></div>;
}
