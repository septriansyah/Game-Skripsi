import React from 'react';
import { GLOSSARY } from '../game/guide';
import { MANUAL } from '../desk/cases';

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

const CAT = { SELECT: 'c-ambil', INSERT: 'c-ubah', UPDATE: 'c-ubah', DELETE: 'danger' };
export function MateriCards() {
  return (
    <div className="materi">
      {MANUAL.map((m) => (
        <article key={m.key} className="mcard">
          <span className={'blk ' + CAT[m.key]}><span className="kw">{m.key}</span></span>
          <p><b>{m.what}</b></p>
          <pre>{m.example}</pre>
          <p className="muted">{m.tips[0]}</p>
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

// Papan peringkat. rows: [{ id, name, score, solved }]
export function Leaderboard({ rows, me, big, empty = 'Belum ada kelompok.' }) {
  if (!rows || !rows.length) return <span className="muted" style={{ fontWeight: 500, fontSize: 14 }}>{empty}</span>;
  return (
    <ol className={'lb' + (big ? ' big' : '')}>
      {rows.map((r, i) => (
        <li key={r.id} className={(r.id === me ? 'me ' : '') + (i < 3 ? 'top' + (i + 1) : '')}>
          <span className="rk">{i + 1}</span>
          <span className="nm">{r.name}{r.id === me && <small> (kamu)</small>}</span>
          <span className="st sn" title="Kasus selesai">{r.solved ?? 0}/4 kasus</span>
          <span className="xp">{r.score ?? 0}</span>
        </li>
      ))}
    </ol>
  );
}

export function rankGroups(groups) {
  return groups
    .map((g) => ({ id: g.id, name: g.name || 'Kelompok', score: Object.values(g.solved || {}).reduce((a, s) => a + (s.score || 0), 0), solved: Object.keys(g.solved || {}).length }))
    .sort((a, b) => b.score - a.score || b.solved - a.solved || a.name.localeCompare(b.name));
}
