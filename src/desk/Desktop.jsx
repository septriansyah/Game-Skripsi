import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useGame } from '../student/GameContext';
import { CASES, PEOPLE, MANUAL, INTRO_MSG, DONE_MSG, caseById, caseStats, scoreOf, totalScore } from './cases';
import { BLOCKS, TOOLBOX, SqlErr, clone, exec, line, sqlOf, slotsOf, valueOptions, schemaOf, initialDb, judge, dbDone, keyCol, targetDb, tableOf } from './engine';
import { Wallpaper, WALLS, wallFor, Evidence, Portrait, DeskIcon } from './art';
import { Lup } from '../components/Art';
import { Modal, Galat, Confetti } from '../components/ui';
import { Leaderboard } from '../components/Guide';
import './desk.css';

/* ---------- suara narasi ---------- */
function useSpeech(on) {
  const [speaking, setSpeaking] = useState(null);
  useEffect(() => () => { try { speechSynthesis.cancel(); } catch { /* */ } }, []);
  const say = (id, text) => {
    try {
      speechSynthesis.cancel();
      if (speaking === id) { setSpeaking(null); return; }
      const u = new SpeechSynthesisUtterance(text); u.lang = 'id-ID';
      const v = speechSynthesis.getVoices().find((x) => /^id/i.test(x.lang)); if (v) u.voice = v;
      u.onend = () => setSpeaking(null); setSpeaking(id); speechSynthesis.speak(u);
    } catch { setSpeaking(null); }
  };
  return { speaking, say: on ? say : () => {}, available: on && typeof window !== 'undefined' && 'speechSynthesis' in window };
}
function ListenBtn({ id, text, sp }) {
  if (!sp.available) return null;
  return <button type="button" className="btn ghost sm listen" aria-pressed={sp.speaking === id} onClick={() => sp.say(id, text)}><svg width="16" height="16"><use href="#i-speaker" /></svg>{sp.speaking === id ? 'Hentikan suara' : 'Dengarkan'}</button>;
}

/* ---------- helper kasus ---------- */
const dbOf = (g, cs) => g.db?.[cs.id] || initialDb(cs);
const isReady = (g, cs) => (cs.kind === 'SELECT' ? !!g.found?.[cs.id] : dbDone(cs, dbOf(g, cs)));
const fmt = (col, v) => (v === null || v === undefined ? '' : col?.money ? 'Rp' + Number(v).toLocaleString('id-ID') : col?.unit ? `${v} ${col.unit}` : v);
function progressOf(cs, db) {
  if (!cs.target) return null;
  const [t, ch] = Object.entries(cs.target)[0]; const k = keyCol(cs.tables[t]).n; const rows = db[t];
  if (ch.add) return { done: ch.add.filter((r) => JSON.stringify(rows.find((x) => x[k] === r[k])) === JSON.stringify(r)).length, of: ch.add.length, label: 'nota tercatat' };
  if (ch.set) { const tg = targetDb(cs)[t]; const ids = Object.keys(ch.set).map(Number); return { done: ids.filter((id) => JSON.stringify(rows.find((x) => x[k] === id)) === JSON.stringify(tg.find((x) => x[k] === id))).length, of: ids.length, label: 'setoran diperbaiki' }; }
  if (ch.del) return { done: ch.del.filter((id) => !rows.some((x) => x[k] === id)).length, of: ch.del.length, label: 'anggota palsu dihapus' };
  return null;
}

/* ---------- jendela ---------- */
function Win({ id, title, icon, z, pos, size, onClose, onFocus, children, onMove }) {
  const drag = (e) => {
    if (e.target.closest('button') || window.matchMedia('(max-width:760px)').matches) return;
    const ox = e.clientX - pos.x, oy = e.clientY - pos.y;
    const mv = (ev) => onMove(id, { x: Math.max(0, Math.min(innerWidth - 120, ev.clientX - ox)), y: Math.max(0, Math.min(innerHeight - 90, ev.clientY - oy)) });
    const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
    addEventListener('pointermove', mv); addEventListener('pointerup', up);
  };
  return (
    <section className="oswin" role="dialog" aria-label={title} style={{ zIndex: z, left: pos.x, top: pos.y, width: size[0], height: size[1] }} onPointerDown={() => onFocus(id)}>
      <header className="oswin-bar" onPointerDown={drag}>
        <DeskIcon name={icon} size={18} /><span>{title}</span>
        <button type="button" className="oswin-x" aria-label={'Tutup ' + title} onClick={() => onClose(id)}>×</button>
      </header>
      <div className="oswin-body">{children}</div>
    </section>
  );
}

/* ---------- Pesan ---------- */
function PesanApp({ g, update, sp, openApp, setCid }) {
  const msgs = useMemo(() => {
    const list = [INTRO_MSG];
    CASES.forEach((c) => { if (c.n <= g.unlocked) list.push({ ...c.msg, id: 'msg-' + c.id, cid: c.id }); if (g.solved?.[c.id]) list.push({ ...DONE_MSG(c), cid: c.id }); });
    return list.reverse();
  }, [g.unlocked, g.solved]);
  const [sel, setSel] = useState(msgs[0]?.id);
  const m = msgs.find((x) => x.id === sel) || msgs[0];
  useEffect(() => { if (m && !(g.read || []).includes(m.id)) update((d) => { d.read = [...(d.read || []), m.id]; }); }, [m?.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const who = PEOPLE[m.from];
  return (
    <div className="split">
      <ul className="inbox" aria-label="Kotak masuk">
        {msgs.map((x) => (
          <li key={x.id}><button type="button" className={(x.id === m.id ? 'on ' : '') + ((g.read || []).includes(x.id) ? '' : 'unread')} onClick={() => setSel(x.id)}>
            <span className="from">{PEOPLE[x.from].name}</span><span className="subj">{x.subject}</span></button></li>
        ))}
      </ul>
      <article className="letter">
        <div className="letter-head"><span className="ava"><Portrait who={m.from} /></span><div><b>{who.name}</b><small>{who.role}</small></div></div>
        <h3>{m.subject}</h3>
        {m.body.map((p, i) => <p key={i}>{p}</p>)}
        <div className="row" style={{ marginTop: 8 }}>
          <ListenBtn id={m.id} text={m.subject + '. ' + m.body.join(' ')} sp={sp} />
          {m.cid && m.id.startsWith('msg-') && <>
            <button type="button" className="btn ghost sm" onClick={() => { setCid(m.cid); openApp('data'); }}>Data mentah</button>
            <button type="button" className="btn ghost sm" onClick={() => { setCid(m.cid); openApp('bukti'); }}>Barang bukti</button>
            <button type="button" className="btn sm" onClick={() => { setCid(m.cid); openApp('cari'); }}>Buka Pencarian</button>
          </>}
        </div>
      </article>
    </div>
  );
}

/* ---------- Manual ---------- */
function ManualApp({ g }) {
  const [ch, setCh] = useState(-1);
  const c = MANUAL[ch];
  return (
    <div className="split manual">
      <nav className="chapters" aria-label="Daftar bab">
        <span className="label">Pilih bab</span>
        <button type="button" className={ch === -1 ? 'on' : ''} onClick={() => setCh(-1)}>Sampul</button>
        {MANUAL.map((x, i) => { const open = g.unlocked >= x.caseN; return <button key={x.key} type="button" className={ch === i ? 'on' : ''} disabled={!open} onClick={() => setCh(i)} title={open ? '' : `Terbuka di kasus ${x.caseN}`}>{open ? x.title.split(' · ')[0] + ' · ' + x.key : `Bab ${i + 1} · terkunci`}</button>; })}
        <p className="muted small">Bab baru terbuka setiap kali kasus berikutnya dimulai.</p>
      </nav>
      {!c ? (
        <div className="cover">
          <svg viewBox="0 0 400 520" className="cover-art" aria-hidden="true">
            <rect width="400" height="520" fill="#26325A" /><rect y="330" width="400" height="190" fill="#E8B623" /><path d="M0 330 L400 300 V340 L0 370Z" fill="#C23B3F" />
            <text x="200" y="120" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="82" fill="#FBF6E8">DML</text>
            <text x="200" y="168" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="22" fill="#E8B623">buku saku</text>
            <text x="200" y="228" textAnchor="middle" fontFamily="Nunito, sans-serif" fontWeight="600" fontSize="20" fill="#DDE2FA">SELECT · INSERT · UPDATE · DELETE</text>
            <text x="24" y="500" fontFamily="Special Elite, monospace" fontSize="15" fill="#26325A">Tim Data Kopdes Sukamaju</text>
          </svg>
          <div className="cover-lup"><Lup mood="senang" size={120} /></div>
          <p className="muted">Empat bab untuk empat kasus. Baca babnya sebelum menyusun kueri, lalu buka lagi kapan pun kalian ragu.</p>
        </div>
      ) : (
        <div className="chapter">
          <span className="label">Bab {ch + 1}</span>
          <h3>{c.title.split(' · ')[1]}</h3>
          <p>{c.what}</p>
          <h4>Bentuk umum</h4><pre className="code">{c.syntax}</pre>
          <table className="lk"><tbody>{c.parts.map(([a, b]) => <tr key={a}><td><code>{a}</code></td><td>{b}</td></tr>)}</tbody></table>
          <h4>Contoh</h4><pre className="code">{c.example}</pre><p className="muted">{c.exampleNote}</p>
          <h4>Ingat</h4><ul className="tips">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      )}
    </div>
  );
}

/* ---------- Barang bukti ---------- */
function BuktiApp({ cs }) {
  const [i, setI] = useState(0); const e = cs.evidence[i];
  return (
    <div className="bukti">
      <div className="bukti-main"><Evidence art={e.art} className="ev-big" /></div>
      <div className="bukti-side">
        <span className="label">Kasus {cs.n} · {cs.place}</span>
        <h3>{e.title}</h3><p>{e.caption}</p>
        <div className="thumbs">{cs.evidence.map((x, k) => <button key={x.art} type="button" className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={x.title}><Evidence art={x.art} /><span>{k + 1}</span></button>)}</div>
      </div>
    </div>
  );
}

/* ---------- tabel hasil ---------- */
function DataTable({ cols, rows, keyName, marks = {} }) {
  const ref = useRef(null);
  const list = keyName ? [...rows].sort((x, y) => (x[keyName] > y[keyName] ? 1 : -1)) : rows;
  useEffect(() => { const w = ref.current; const r = w?.querySelector('tr.ins, tr.upd, tr.del'); if (w && r) w.scrollTop = Math.max(0, r.offsetTop - 44); }, [rows, marks]);
  rows = list;
  return (
    <div className="tblwrap" ref={ref}><table className="tbl"><thead><tr>{cols.map((c) => <th key={c.n} className={c.key ? 'key' : ''}>{c.n}</th>)}</tr></thead>
      <tbody>{rows.length ? rows.map((r, i) => <tr key={keyName ? r[keyName] : i} className={keyName ? marks[r[keyName]] || '' : 'hit'}>{cols.map((c) => <td key={c.n} className={c.t === 'num' ? 'num' : ''}>{fmt(c, r[c.n])}</td>)}</tr>)
        : <tr><td colSpan={cols.length} className="muted">0 baris</td></tr>}</tbody></table></div>
  );
}
const hl = (s) => s.split(/(\bSELECT\b|\bFROM\b|\bWHERE\b|\bAND\b|\bINSERT INTO\b|\bVALUES\b|\bUPDATE\b|\bSET\b|\bDELETE FROM\b|'[^']*'|___)/g)
  .map((p, i) => (/^(SELECT|FROM|WHERE|AND|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM)$/.test(p) ? <span key={i} className="k">{p}</span> : p.startsWith("'") ? <span key={i} className="s">{p}</span> : p === '___' ? <span key={i} className="e">{p}</span> : p));

/* ---------- Data mentah ---------- */
function DataApp({ g, cs }) {
  const tables = Object.keys(cs.tables);
  const [t, setT] = useState(tables[0]);
  const [view, setView] = useState('awal');
  const tbl = cs.tables[t]; const key = keyCol(tbl).n;
  const rows = view === 'awal' ? tbl.rows : dbOf(g, cs)[t];
  const changed = cs.kind !== 'SELECT';
  return (
    <div className="pad datamentah">
      <div>
        <span className="label">Kasus {cs.n} · {cs.place}</span>
        <p>Ini isi database kasus sebelum diselidiki. Baca dulu setiap tabel: kolom apa saja yang ada, nilai apa yang mencurigakan, dan baris mana yang cocok dengan barang bukti. Setelah itu susun kuerinya di Pencarian.</p>
      </div>
      <div className="row">
        {tables.length > 1 && <div className="tabs2" role="tablist" style={{ margin: 0 }}>{tables.map((x) => <button key={x} type="button" role="tab" aria-selected={t === x} onClick={() => setT(x)}>{x}</button>)}</div>}
        {changed && <div className="tabs2" role="tablist" aria-label="Versi data" style={{ margin: 0 }}>
          <button type="button" role="tab" aria-selected={view === 'awal'} onClick={() => setView('awal')}>Data awal kasus</button>
          <button type="button" role="tab" aria-selected={view === 'kini'} onClick={() => setView('kini')}>Data sekarang</button>
        </div>}
        <span className="grow" /><span className="muted small">{t} · {rows.length} baris · {tbl.cols.length} kolom</span>
      </div>
      <div className="datamentah-tbl"><DataTable cols={tbl.cols} rows={rows} keyName={key} /></div>
      <p className="muted small">Kolom bertanda kunci ({key}) tidak boleh kembar. {changed ? 'Data awal tidak ikut berubah saat kalian menjalankan kueri. Pilih "Data sekarang" untuk melihat hasil perubahan kalian.' : 'Di kasus ini data hanya dibaca, tidak diubah.'}</p>
    </div>
  );
}

/* ---------- Pencarian (blok kueri) ---------- */
function CariApp({ g, cs, update, log, sound, toast, openApp }) {
  const schema = useMemo(() => schemaOf(cs), [cs]);
  const db = dbOf(g, cs);
  const solved = !!g.solved?.[cs.id];
  const [stack, setStack] = useState([]);
  const [out, setOut] = useState(null);
  const [galat, setGalat] = useState(null);
  const [warn, setWarn] = useState(null);
  const [hintN, setHintN] = useState(0);
  const st = caseStats(g, cs.id);
  const prog = progressOf(cs, db);
  const bump = (k) => update((d) => { d.stats = d.stats || {}; d.stats[cs.id] = { ...caseStats(d, cs.id), [k]: (caseStats(d, cs.id)[k] || 0) + 1 }; });

  const add = (k) => { setStack((s) => [...s, { k, v: ['FROM', 'INSERT', 'UPDATE', 'DELETE'].includes(k) ? { t: Object.keys(schema)[0] } : {} }]); sound('pop'); };
  const setV = (i, n, v) => setStack((s) => { const c = clone(s); c[i].v[n] = v; if (n === 't') { Object.keys(c[i].v).forEach((x) => { if (x !== 't') delete c[i].v[x]; }); } if (n === 'c') delete c[i].v.v; return c; });
  const move = (i, d) => { const j = i + d; if (j < 0 || j >= stack.length) return; setStack((s) => { const c = clone(s); [c[i], c[j]] = [c[j], c[i]]; return c; }); };
  const del = (i) => setStack((s) => s.filter((_, k) => k !== i));
  const table = tableOf(stack);

  const run = (force) => {
    let res;
    try { res = exec(stack, db, schema); } catch (e) {
      if (e instanceof SqlErr) { sound('err'); setGalat(e); bump('galat'); log({ type: 'galat', case: cs.id, title: e.title }); return; } throw e;
    }
    if (res.kind !== 'SELECT' && solved) { toast('Kasus ini sudah ditutup. Di sini kalian hanya bisa menjalankan SELECT.', 'i-lock'); return; }
    if (res.noWhere && force !== true) { setWarn(res); return; }
    setWarn(null); bump('runs');
    if (res.kind === 'SELECT') {
      const cols = res.sel.cols.map((n) => schema[res.table].cols.find((c) => c.n === n));
      const rows = res.sel.rows.map((r) => Object.fromEntries(res.sel.cols.map((c, i) => [c, r[i]])));
      let note = `${res.aff} baris ditemukan.`;
      if (cs.selectGoal && !g.found?.[cs.id] && res.table === cs.selectGoal.table) {
        const hit = [...res.sel.keys].sort().join() === [...cs.selectGoal.keys].sort().join();
        if (hit && res.sel.cols.includes('nama')) { update((d) => { d.found = { ...d.found, [cs.id]: true }; }, true); sound('win'); note = 'Hanya satu orang yang cocok dengan semua bukti. Aplikasi Penangkapan sekarang terbuka.'; }
        else if (hit) note = 'Barisnya sudah tepat. Tampilkan juga kolom nama supaya pelakunya terlihat.';
        else if (res.aff > cs.selectGoal.keys.length && stack.some((b) => b.k === 'WHERE')) note = `${res.aff} baris ditemukan. Bukti menunjuk satu orang saja. Tambahkan syarat lain dengan AND.`;
      } else sound('pop');
      setOut({ kind: 'SELECT', sql: res.sql, cols, rows, note, tone: 'ok' });
      log({ type: 'run', case: cs.id, sql: res.sql, aff: res.aff, kind: res.kind });
      return;
    }
    const verdict = judge(cs, db, res);
    const tcols = schema[res.table].cols; const k = keyCol(schema[res.table]).n;
    const shown = res.kind === 'DELETE' ? [...res.rows, ...res.deleted].sort((a, b) => (a[k] > b[k] ? 1 : -1)) : res.rows;
    if (!verdict.ok) {
      sound('bad'); bump('mistakes');
      setOut({ kind: res.kind, sql: res.sql, cols: tcols, rows: shown, marks: res.marks, key: k, note: verdict.msg, tone: 'bad', deleted: res.deleted });
      log({ type: 'wrong', case: cs.id, sql: res.sql, aff: res.aff, kind: res.kind });
      return;
    }
    const nextDb = { ...db, [res.table]: res.rows };
    update((d) => { d.db = { ...d.db, [cs.id]: nextDb }; }, true);
    const done = dbDone(cs, nextDb);
    sound(done ? 'win' : 'ok');
    setOut({ kind: res.kind, sql: res.sql, cols: tcols, rows: shown, marks: res.marks, key: k, tone: 'ok', deleted: res.deleted,
      note: verdict.noop ? `${res.aff} baris cocok, tetapi nilainya memang sudah sama. Tidak ada yang berubah.` : done ? `${res.aff} baris terpengaruh. Database kasus sudah benar. Aplikasi Penangkapan sekarang terbuka.` : `${res.aff} baris terpengaruh. Perubahan sesuai bukti.` });
    log({ type: 'run', case: cs.id, sql: res.sql, aff: res.aff, kind: res.kind });
    setStack([]);
  };
  const ready = isReady(g, cs);

  return (
    <div className="cari">
      <aside className="cari-side">
        <span className="label">Database kasus {cs.n}</span>
        {Object.entries(schema).map(([t, x]) => (
          <div key={t} className="schema"><b>{t}</b><ul>{x.cols.map((c) => <li key={c.n}><span>{c.n}{c.key ? ' · kunci' : ''}</span><small>{c.t === 'num' ? 'angka' : 'teks'}</small></li>)}</ul></div>
        ))}
        <button type="button" className="btn ghost sm" onClick={() => openApp('data')}>Lihat data mentah</button>
        {cs.panel === 'rekap' && <Rekap db={db} />}
        {prog && <div className="prog-note"><b>{prog.done}/{prog.of}</b> {prog.label}</div>}
        {ready && !solved && <button type="button" className="btn sm" onClick={() => openApp('tangkap')}>Buka Penangkapan</button>}
        <div className="hintbox">
          {hintN > 0 && <ol>{cs.hints.slice(0, hintN).map((h) => <li key={h}>{h}</li>)}</ol>}
          {hintN < cs.hints.length && <button type="button" className="btn ghost sm" onClick={() => { setHintN(hintN + 1); bump('hints'); log({ type: 'hint', case: cs.id }); }}>{hintN ? 'Petunjuk berikutnya' : 'Minta petunjuk Si Lup'}</button>}
        </div>
        <span className="muted small">Kesalahan data: {st.mistakes} · galat: {st.galat}</span>
      </aside>

      <div className="cari-main">
        <div className="toolbar" aria-label="Kotak blok">
          {TOOLBOX.map(([n, list]) => { const L = list.filter((k) => cs.tools.includes(k)); return L.length ? (
            <div className="tgroup" key={n}><span className="label">{n}</span><div className="row">{L.map((k) => <button key={k} type="button" className={'blk ' + BLOCKS[k].cat} onClick={() => add(k)}><span className="kw">{BLOCKS[k].label}</span></button>)}</div></div>) : null; })}
        </div>

        <div className="ws" aria-label="Area kerja kueri">
          {!stack.length && <div className="ws-empty"><Lup size={48} />Ketuk blok di atas untuk mulai menyusun kueri.</div>}
          {stack.map((b, i) => (
            <div className="ws-row" key={i + b.k}>
              <div className="ctl"><button type="button" aria-label="Naikkan" onClick={() => move(i, -1)}>▲</button><button type="button" aria-label="Turunkan" onClick={() => move(i, 1)}>▼</button></div>
              <div className={'blk ' + BLOCKS[b.k].cat}><span className="kw">{BLOCKS[b.k].label}</span>
                {slotsOf(b, schema).map((s, j) => {
                  if (typeof s === 'string') return <span key={j} className="kw">{s}</span>;
                  const [n, opts, optional, colLabel] = s; const val = b.v[n] || '';
                  const tbl = b.v.t || table;
                  const options = opts || (b.k === 'INSERT' ? valueOptions(cs, db, schema, tbl, colLabel, 'insert') : b.k === 'UPDATE' ? valueOptions(cs, db, schema, tbl, b.v.c, 'set') : valueOptions(cs, db, schema, tbl, b.v.c, 'where'));
                  return (
                    <span key={j} className="slotwrap">{colLabel && <small>{colLabel}</small>}
                      <select className={'slot' + (val ? '' : ' empty')} aria-label={colLabel || n} value={val} onChange={(e) => setV(i, n, e.target.value)}>
                        <option value="">{optional ? '+ kolom' : n === 'v' && !b.v.c ? 'pilih kolom dulu' : 'pilih…'}</option>
                        {options.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select></span>
                  );
                })}
              </div>
              <div className="ctl"><button type="button" className="del" aria-label="Hapus blok" onClick={() => del(i)}>×</button></div>
            </div>
          ))}
        </div>
        <div className="preview" aria-label="Kueri yang terbentuk">{stack.length ? hl(sqlOf(stack, schema)) : <span style={{ opacity: 0.6 }}>-- kueri kamu muncul di sini</span>}</div>
        <div className="run-row"><span className="grow" /><button className="btn ghost sm" type="button" onClick={() => setStack([])}>Kosongkan</button><button className="btn" type="button" onClick={run}>Jalankan kueri</button></div>

        {out && (
          <div className={'result ' + out.tone}>
            <p className="result-note">{out.note}</p>
            <DataTable cols={out.cols} rows={out.rows} keyName={out.key} marks={out.marks} />
          </div>
        )}
      </div>
      {galat && <Galat err={galat} lines={stack.map((b) => line(b, schema))} onClose={() => setGalat(null)} />}
      {warn && (
        <Modal tone="err" onClose={() => setWarn(null)}>
          <Lup mood="kaget" className="lupi" /><h3>{warn.kind} tanpa WHERE</h3>
          <p>Kueri ini akan mengenai {warn.aff} baris sekaligus. Kalau ternyata salah, Si Lup memulihkan database dan skor kasus berkurang.</p>
          <div className="btns"><button className="btn ghost" type="button" onClick={() => setWarn(null)}>Batal, tambah WHERE</button><button className="btn blood" type="button" onClick={() => run(true)}>Tetap jalankan</button></div>
        </Modal>
      )}
    </div>
  );
}
function Rekap({ db }) {
  const rows = db.setoran_kas.map((s) => { const tot = db.nota_penjualan.filter((n) => n.shift === s.shift).reduce((a, n) => a + n.total, 0); return { ...s, tot, sel: s.uang_disetor - tot }; });
  return (
    <div className="schema rekap"><b>Rekap kas per shift</b>
      <table><tbody><tr><th>Shift</th><th>Nota</th><th>Selisih</th></tr>{rows.map((r) => <tr key={r.shift} className={r.sel < 0 ? 'minus' : ''}><td>{r.shift}</td><td>{'Rp' + r.tot.toLocaleString('id-ID')}</td><td>{r.sel === 0 ? 'cocok' : (r.sel < 0 ? '−Rp' : 'Rp') + Math.abs(r.sel).toLocaleString('id-ID')}</td></tr>)}</tbody></table>
    </div>
  );
}

/* ---------- Catatan ---------- */
function CatatanApp({ g, cs, update }) {
  return (
    <div className="catatan">
      <span className="label">Kasus {cs.n} · {cs.title}</span>
      <p className="muted">Tulis temuan kelompok: bukti apa yang dipakai, kueri apa yang dijalankan, dan siapa pelakunya. Guru bisa membaca catatan ini.</p>
      <textarea className="ta" rows={12} value={g.notes?.[cs.id] || ''} placeholder="Contoh: CCTV menunjukkan pukul 22.41, jadi kami memakai WHERE jam > '22:00' …" onChange={(e) => update((d) => { d.notes = { ...d.notes, [cs.id]: e.target.value }; })} />
      <span className="muted small">Tersimpan otomatis.</span>
    </div>
  );
}

/* ---------- Penangkapan ---------- */
function TangkapApp({ g, cs, update, log, sound, openApp, setCid }) {
  const [pick, setPick] = useState(null); const [res, setRes] = useState(null);
  const solved = g.solved?.[cs.id]; const ready = isReady(g, cs);
  if (solved) {
    return (
      <div className="tangkap done">
        <Confetti run={res?.ok} />
        <span className="label">Kasus {cs.n} ditutup</span>
        <div className="arrested"><span className="ava big"><Portrait who={cs.culprit} /></span><div><h3>{PEOPLE[cs.culprit].name} ditangkap</h3><p>{cs.reason}</p></div></div>
        <div className="scoreline"><b>{solved.score}</b><span>skor kasus · {solved.wrongArrest} salah tangkap · {solved.mistakes} kesalahan data</span></div>
        {cs.n < 4 && <button className="btn" type="button" onClick={() => { setCid(CASES[cs.n].id); openApp('pesan'); }}>Buka kasus {cs.n + 1}</button>}
      </div>
    );
  }
  if (!ready) {
    return (
      <div className="tangkap locked">
        <Lup mood="bingung" size={84} />
        <h3>Surat penangkapan belum bisa dibuat</h3>
        <p>{cs.kind === 'SELECT' ? 'Temukan dulu satu orang yang cocok dengan semua bukti lewat SELECT di aplikasi Pencarian. Tampilkan kolom nama.' : `Perbaiki dulu database kasus dengan ${cs.kind} di aplikasi Pencarian sampai semuanya sesuai bukti.`}</p>
        <button className="btn sm" type="button" onClick={() => openApp('cari')}>Buka Pencarian</button>
      </div>
    );
  }
  const arrest = () => {
    if (!pick) return;
    const ok = pick === cs.culprit;
    log({ type: 'arrest', case: cs.id, who: PEOPLE[pick].name, ok });
    if (!ok) {
      sound('bad'); setRes({ ok: false, who: pick });
      update((d) => { d.stats = d.stats || {}; const s = caseStats(d, cs.id); d.stats[cs.id] = { ...s, wrongArrest: s.wrongArrest + 1 }; }, true);
      return;
    }
    sound('win'); setRes({ ok: true });
    update((d) => { const s = caseStats(d, cs.id); d.solved = { ...d.solved, [cs.id]: { score: scoreOf(s), mistakes: s.mistakes, wrongArrest: s.wrongArrest, at: Date.now() } }; d.unlocked = Math.max(d.unlocked, Math.min(4, cs.n + 1)); }, true);
  };
  return (
    <div className="tangkap">
      <span className="label">Surat penangkapan · kasus {cs.n}</span>
      <p>Pilih satu tersangka yang paling sesuai dengan bukti dan hasil kueri kalian. Salah tangkap mengurangi skor 10 poin.</p>
      <div className="suspects">
        {cs.suspects.map((s) => (
          <button key={s} type="button" className={'suspect' + (pick === s ? ' on' : '') + (res && !res.ok && res.who === s ? ' wrong' : '')} onClick={() => { setPick(s); setRes(null); }} aria-pressed={pick === s}>
            <span className="ava"><Portrait who={s} /></span><b>{PEOPLE[s].name}</b><small>{PEOPLE[s].role}</small>
          </button>
        ))}
      </div>
      {res && !res.ok && <div className="alibi"><b>{PEOPLE[res.who].name} punya alibi.</b> {cs.alibi[res.who]}</div>}
      <div className="run-row"><span className="grow" /><button className="btn" type="button" disabled={!pick} onClick={arrest}>Serahkan ke Pak Bhabin</button></div>
    </div>
  );
}

/* ---------- Peringkat & Pengaturan ---------- */
function PeringkatApp({ g, cls }) {
  return <div className="pad"><p className="muted">Urut berdasarkan skor total, lalu jumlah kasus selesai. Diperbarui selama dashboard guru terbuka.</p><Leaderboard rows={cls?.board} me={g.uid || g.id} empty="Peringkat muncul saat dashboard guru dibuka." /></div>;
}
function AturApp({ g, update, onLeave }) {
  return (
    <div className="pad atur">
      <label className="set-row"><span>Efek suara</span><button className="switch" type="button" role="switch" aria-checked={g.sfx !== false} onClick={() => update((d) => { d.sfx = d.sfx === false; })} /></label>
      <label className="set-row"><span>Suara narasi (tombol Dengarkan)</span><button className="switch" type="button" role="switch" aria-checked={g.voice !== false} onClick={() => update((d) => { d.voice = d.voice === false; })} /></label>
      <div><span className="label">Latar desktop</span>
        <div className="walls">
          <button type="button" className={!WALLS[g.wall] ? 'on' : ''} onClick={() => update((d) => { d.wall = null; })}><span className="auto">Ikuti kasus</span><small>Bergantian tiap kasus</small></button>
          {Object.entries(WALLS).map(([k, label]) => <button key={k} type="button" className={g.wall === k ? 'on' : ''} onClick={() => update((d) => { d.wall = k; })} aria-label={label}><Wallpaper kind={k} lup={false} /><small>{label}</small></button>)}
        </div>
      </div>
      <div className="row"><span className="muted">{g.name}{g.members ? ' · ' + g.members : ''}</span><span className="grow" /><button className="btn ghost sm" type="button" onClick={onLeave}>Keluar dari LupOS</button></div>
    </div>
  );
}

/* ---------- Desktop ---------- */
const APPS = [
  ['pesan', 'Pesan', [760, 520]], ['data', 'Data Mentah', [900, 640]], ['manual', 'Manual', [860, 580]], ['bukti', 'Barang Bukti', [900, 520]], ['cari', 'Pencarian', [1160, 700]],
  ['catatan', 'Catatan', [520, 480]], ['tangkap', 'Penangkapan', [780, 560]], ['peringkat', 'Peringkat', [480, 460]], ['atur', 'Pengaturan', [560, 520]],
];
function DesktopInner({ onLeave }) {
  const G = useGame(); const { g, cls, update, sound } = G;
  const firstOpen = CASES.find((c) => c.n <= g.unlocked && !g.solved?.[c.id]) || CASES[Math.min(g.unlocked, 4) - 1];
  const [cid, setCid] = useState(firstOpen.id);
  const cs = caseById(cid);
  const [wins, setWins] = useState({});
  const zTop = useRef(10);
  const [confirmOut, setConfirmOut] = useState(false);
  const [clock, setClock] = useState(new Date());
  const sp = useSpeech(g.voice !== false);
  useEffect(() => { const t = setInterval(() => setClock(new Date()), 30000); return () => clearInterval(t); }, []);
  useEffect(() => { if (!g.seenIntro) { openApp('pesan'); update((d) => { d.seenIntro = true; }, true); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  // Di awal setiap kasus, Data Mentah terbuka otomatis (di bawah jendela Pesan) supaya tabelnya dibaca dulu.
  useEffect(() => {
    if ((g.seenData || []).includes(cid) || g.solved?.[cid]) return;
    openApp('data');
    setWins((w) => (w.pesan ? { ...w, pesan: { ...w.pesan, z: ++zTop.current } } : w));
    update((d) => { d.seenData = [...(d.seenData || []), cid]; }, true);
  }, [cid]); // eslint-disable-line react-hooks/exhaustive-deps

  function openApp(id) {
    sound('pop');
    setWins((w) => {
      const i = APPS.findIndex((a) => a[0] === id); const sz = APPS[i][2];
      const left = innerWidth > 760 ? 236 : 0; const x = Math.max(left, Math.min(innerWidth - sz[0] - 8, left + 16 + i * 24)); const y = Math.max(8, Math.min(innerHeight - sz[1] - 56, 24 + i * 22));
      return { ...w, [id]: { z: ++zTop.current, pos: w[id]?.pos || { x, y } } };
    });
  }
  const close = (id) => setWins((w) => { const c = { ...w }; delete c[id]; return c; });
  const focus = (id) => setWins((w) => (w[id] && w[id].z !== zTop.current ? { ...w, [id]: { ...w[id], z: ++zTop.current } } : w));
  const moveWin = (id, pos) => setWins((w) => ({ ...w, [id]: { ...w[id], pos } }));

  const unread = useMemo(() => {
    const ids = ['intro', ...CASES.filter((c) => c.n <= g.unlocked).map((c) => 'msg-' + c.id), ...CASES.filter((c) => g.solved?.[c.id]).map((c) => 'done-' + c.id)];
    return ids.filter((x) => !(g.read || []).includes(x)).length;
  }, [g.unlocked, g.solved, g.read]);
  const solvedN = Object.keys(g.solved || {}).length;
  const ready = isReady(g, cs) && !g.solved?.[cs.id];

  const body = (id) => {
    const p = { g, cs, cls, update, log: G.log, sound, toast: G.toast, openApp, setCid, sp, onLeave: () => setConfirmOut(true) };
    if (id === 'pesan') return <PesanApp {...p} />;
    if (id === 'data') return <DataApp key={cid} {...p} />;
    if (id === 'manual') return <ManualApp {...p} />;
    if (id === 'bukti') return <BuktiApp key={cid} {...p} />;
    if (id === 'cari') return <CariApp key={cid} {...p} />;
    if (id === 'catatan') return <CatatanApp {...p} />;
    if (id === 'tangkap') return <TangkapApp key={cid} {...p} />;
    if (id === 'peringkat') return <PeringkatApp {...p} />;
    if (id === 'atur') return <AturApp {...p} />;
    return null;
  };

  return (
    <div className="desk">
      <Wallpaper className="desk-wall" kind={wallFor(g.wall, cs.n)} mood={Object.keys(g.solved || {}).length === 4 ? 'done' : cs.id} />
      <nav className="desk-icons" aria-label="Aplikasi">
        {[['pesan', 'Pesan', unread], ['data', 'Data Mentah'], ['manual', 'Manual'], ['bukti', 'Barang Bukti'], ['cari', 'Pencarian'], ['catatan', 'Catatan'], ['tangkap', 'Penangkapan', ready ? '!' : 0], ['peringkat', 'Peringkat'], ['atur', 'Pengaturan']].map(([id, label, badge]) => (
          <button key={id} type="button" className="dicon" onClick={() => openApp(id)}>
            <span className="dicon-img"><DeskIcon name={id} />{badge ? <i className="dbadge">{badge}</i> : null}</span><span className="dicon-label">{label}</span>
          </button>
        ))}
        <button type="button" className="dicon" onClick={() => setConfirmOut(true)}><span className="dicon-img"><DeskIcon name="keluar" /></span><span className="dicon-label">Keluar</span></button>
      </nav>

      {APPS.filter(([id]) => wins[id]).map(([id, title, size]) => (
        <Win key={id} id={id} title={['data', 'bukti', 'cari', 'catatan', 'tangkap'].includes(id) ? `${title} · kasus ${cs.n}` : title} icon={id} z={wins[id].z} pos={wins[id].pos} size={size} onClose={close} onFocus={focus} onMove={moveWin}>{body(id)}</Win>
      ))}

      <footer className="taskbar">
        <span className="os-name"><Lup mood="senang" size={22} />LupOS</span>
        <label className="case-pick"><span className="sr">Kasus aktif</span>
          <select value={cid} onChange={(e) => setCid(e.target.value)}>
            {CASES.map((c) => <option key={c.id} value={c.id} disabled={c.n > g.unlocked}>{`Kasus ${c.n} · ${c.title}${g.solved?.[c.id] ? ' (selesai)' : c.n > g.unlocked ? ' (terkunci)' : ''}`}</option>)}
          </select></label>
        <div className="task-wins">{APPS.filter(([id]) => wins[id]).map(([id, title]) => <button key={id} type="button" className={wins[id].z === zTop.current ? 'on' : ''} onClick={() => focus(id)}><DeskIcon name={id} size={16} />{title}</button>)}</div>
        <span className="task-stat">{solvedN}/4 kasus · skor {totalScore(g)}</span>
        <span className="task-clock">{clock.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</span>
      </footer>

      {confirmOut && (
        <Modal tone="info" onClose={() => setConfirmOut(false)}>
          <Lup mood="netral" className="lupi" /><h3>Keluar dari LupOS?</h3>
          <p>Progres kelompok sudah tersimpan. Masuk lagi dari perangkat yang sama untuk melanjutkan.</p>
          <div className="btns"><button className="btn ghost" type="button" onClick={() => setConfirmOut(false)}>Batal</button><button className="btn" type="button" onClick={() => { G.flush(); onLeave(); }}>Keluar</button></div>
        </Modal>
      )}
    </div>
  );
}

// Tunggu data kelompok dan kelas termuat sebelum menggambar desktop.
export default function Desktop({ onLeave }) {
  const { g, cls } = useGame();
  if (cls === null) return <div className="center-page"><div className="auth-card"><h2>Kelas tidak ditemukan</h2><p>Kelas ini sudah dihapus guru.</p><button className="btn" type="button" onClick={onLeave}>Kembali</button></div></div>;
  if (!g || cls === undefined) return <div className="center-page"><Lup size={90} /></div>;
  return <DesktopInner onLeave={onLeave} />;
}
