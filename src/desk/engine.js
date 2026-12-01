// Mesin kueri blok yang umum: bekerja untuk tabel kasus mana pun.
// Nilai di slot disimpan dalam bentuk literal SQL: angka "520", teks "'Belakang'".

export class SqlErr extends Error {
  constructor(title, msg, line, face) { super(msg); this.title = title; this.line = line ?? -1; this.face = face || 'bingung'; this.slot = null; }
}
export const clone = (o) => JSON.parse(JSON.stringify(o));
export const lit = (x) => (String(x).startsWith("'") ? String(x).slice(1, -1) : Number(x));
export const toLit = (v, col) => (col && col.t === 'num' ? String(v) : `'${v}'`);
const cmp = (a, op, b) => (op === '=' ? a === b : op === '!=' ? a !== b : op === '>' ? a > b : op === '<' ? a < b : op === '>=' ? a >= b : a <= b);
export const OPS = ['=', '!=', '>', '<', '>=', '<='];

export const BLOCKS = {
  SELECT: { cat: 'c-ambil', head: true, label: 'SELECT' },
  FROM: { cat: 'c-sumber', label: 'FROM' },
  WHERE: { cat: 'c-saring', label: 'WHERE' },
  AND: { cat: 'c-logika', label: 'AND' },
  INSERT: { cat: 'c-ubah', head: true, label: 'INSERT INTO' },
  UPDATE: { cat: 'c-ubah', head: true, label: 'UPDATE' },
  DELETE: { cat: 'danger', head: true, label: 'DELETE FROM' },
};
export const TOOLBOX = [['Ambil data', ['SELECT', 'FROM']], ['Saring', ['WHERE', 'AND']], ['Ubah data (DML)', ['INSERT', 'UPDATE', 'DELETE']]];

export const keyCol = (tbl) => tbl.cols.find((c) => c.key) || tbl.cols[0];
export const tableOf = (stack) => (stack.find((b) => ['FROM', 'INSERT', 'UPDATE', 'DELETE'].includes(b.k) && b.v.t) || {}).v?.t;

/* ---------- teks SQL ---------- */
export function line(b, schema) {
  const v = b.v, V = (x) => x || '___';
  if (b.k === 'SELECT') { const cs = ['c1', 'c2', 'c3'].map((n) => v[n]).filter(Boolean); return 'SELECT ' + (cs.length ? cs.join(', ') : '___'); }
  if (b.k === 'FROM') return 'FROM ' + V(v.t);
  if (b.k === 'WHERE') return `WHERE ${V(v.c)} ${V(v.op)} ${V(v.v)}`;
  if (b.k === 'AND') return `  AND ${V(v.c)} ${V(v.op)} ${V(v.v)}`;
  if (b.k === 'INSERT') {
    const cols = v.t && schema[v.t] ? schema[v.t].cols.map((c) => c.n) : [];
    return `INSERT INTO ${V(v.t)} (${cols.join(', ')})\nVALUES (${cols.map((c) => V(v['i_' + c])).join(', ')})`;
  }
  if (b.k === 'UPDATE') return `UPDATE ${V(v.t)}\nSET ${V(v.c)} = ${V(v.v)}`;
  if (b.k === 'DELETE') return 'DELETE FROM ' + V(v.t);
  return '';
}
export const sqlOf = (st, schema) => st.map((b) => line(b, schema)).join('\n') + (st.length ? ';' : '');

/* ---------- pilihan slot ---------- */
export function slotsOf(b, schema) {
  const t = b.v.t; const tbl = schema[t];
  const allCols = [...new Set(Object.values(schema).flatMap((x) => x.cols.map((c) => c.n)))];
  const cols = tbl ? tbl.cols.map((c) => c.n) : allCols;
  if (b.k === 'SELECT') return [['c1', ['*', ...cols]], ['c2', cols, true], ['c3', cols, true]];
  if (b.k === 'FROM' || b.k === 'DELETE') return [['t', Object.keys(schema)]];
  if (b.k === 'WHERE' || b.k === 'AND') return [['c', cols], ['op', OPS], ['v', null]];
  if (b.k === 'UPDATE') return [['t', Object.keys(schema)], 'SET', ['c', tbl ? tbl.cols.filter((c) => !c.key).map((c) => c.n) : []], '=', ['v', null]];
  if (b.k === 'INSERT') return [['t', Object.keys(schema)], ...(tbl ? tbl.cols.map((c) => ['i_' + c.n, null, false, c.n]) : [])];
  return [];
}
// Nilai yang bisa dipilih untuk sebuah kolom: nilai yang ada di tabel + tambahan dari kasus
export function valueOptions(cs, db, schema, table, col, mode) {
  const tbls = table ? [table] : Object.keys(schema);
  for (const t of tbls) {
    const c = schema[t]?.cols.find((x) => x.n === col); if (!c) continue;
    if (mode === 'insert' && cs.insertOptions?.[col]) return cs.insertOptions[col];
    if (mode === 'set' && cs.setOptions?.[col]) return cs.setOptions[col];
    const vals = new Set((db[t] || []).map((r) => r[col]));
    (cs.extra?.[col] || []).forEach((x) => vals.add(c.t === 'num' ? Number(x) : x));
    return [...vals].sort((a, b) => (c.t === 'num' ? a - b : String(a).localeCompare(String(b)))).map((x) => toLit(x, c));
  }
  return [];
}

/* ---------- validasi ---------- */
export function check(st, schema) {
  const idx = (k) => st.findIndex((b) => b.k === k);
  if (!st.length) throw new SqlErr('Area kerja kosong', 'Ketuk blok di kotak blok dulu: SELECT, INSERT, UPDATE, atau DELETE.');
  const heads = st.filter((b) => BLOCKS[b.k].head);
  if (!heads.length) throw new SqlErr('Perintah utamanya mana?', 'Setiap kueri dimulai dengan SELECT, INSERT, UPDATE, atau DELETE.');
  if (heads.length > 1) throw new SqlErr('Dua perintah dalam satu kueri', `Ada ${heads.map((h) => h.k).join(' dan ')} sekaligus. Jalankan satu per satu.`, st.indexOf(heads[1]), 'kaget');
  if (!BLOCKS[st[0].k].head) throw new SqlErr('Urutan blok keliru', `Perintah utama (${heads[0].k}) harus berada paling atas.`, 0, 'kaget');
  const seen = {};
  st.forEach((b, i) => { if (seen[b.k]) throw new SqlErr('Blok dobel', `Blok ${b.k} muncul dua kali.`, i); seen[b.k] = 1; });
  const kind = st[0].k;
  if (kind === 'SELECT' && idx('FROM') !== 1) throw new SqlErr('Tabelnya belum dipilih', 'SELECT butuh blok FROM tepat di bawahnya.', idx('FROM'));
  if (kind !== 'SELECT' && idx('FROM') >= 0) throw new SqlErr('FROM tidak diperlukan', `${kind} sudah menyebut tabelnya sendiri.`, idx('FROM'));
  if (kind === 'INSERT' && (idx('WHERE') >= 0 || idx('AND') >= 0)) throw new SqlErr('INSERT tidak memakai WHERE', 'INSERT menambah baris baru, jadi tidak ada baris yang perlu disaring.', Math.max(idx('WHERE'), idx('AND')));
  if (idx('AND') >= 0 && idx('WHERE') < 0) throw new SqlErr('AND tanpa WHERE', 'AND menambah syarat ke WHERE, jadi pasang WHERE dulu.', idx('AND'));
  if (idx('AND') >= 0 && idx('AND') < idx('WHERE')) throw new SqlErr('Urutan blok keliru', 'AND harus berada di bawah WHERE.', idx('AND'), 'kaget');
  const t = tableOf(st);
  for (let i = 0; i < st.length; i++) {
    const b = st[i];
    for (const s of slotsOf(b, schema)) {
      if (typeof s === 'string' || s[2]) continue;
      if (!b.v[s[0]]) { const e = new SqlErr('Ada slot yang kosong', `Blok ${b.k} belum lengkap. Isi slot yang bergaris putus-putus.`, i); e.slot = [i, s[0]]; throw e; }
    }
  }
  const tbl = schema[t];
  const colNames = tbl.cols.map((c) => c.n);
  st.forEach((b, i) => {
    const used = b.k === 'SELECT' ? ['c1', 'c2', 'c3'].map((n) => b.v[n]).filter((x) => x && x !== '*') : ['WHERE', 'AND', 'UPDATE'].includes(b.k) ? [b.v.c] : [];
    used.forEach((c) => { if (!colNames.includes(c)) throw new SqlErr('Kolom tidak ditemukan', `Tabel ${t} tidak punya kolom ${c}. Kolomnya: ${colNames.join(', ')}.`, i); });
  });
  return kind;
}

/* ---------- eksekusi ---------- */
export function exec(st, db, schema) {
  const kind = check(st, schema);
  const t = tableOf(st); const tbl = schema[t]; const key = keyCol(tbl).n;
  const colT = (n) => tbl.cols.find((c) => c.n === n)?.t;
  const g = (k) => st.find((b) => b.k === k);
  const conds = ['WHERE', 'AND'].map(g).filter(Boolean).map((b) => b.v);
  const match = (r) => conds.every((w) => { const R = lit(w.v); const L = r[w.c]; return cmp(colT(w.c) === 'num' ? Number(L) : String(L), w.op, colT(w.c) === 'num' ? Number(R) : String(R)); });
  const rows = clone(db[t] || []); const marks = {}; let aff = 0, sel = null, deleted = [];
  if (kind === 'SELECT') {
    const s = g('SELECT').v; let cols = [];
    ['c1', 'c2', 'c3'].forEach((n) => { const v = s[n]; if (!v) return; if (v === '*') cols.push(...tbl.cols.map((c) => c.n)); else cols.push(v); });
    cols = [...new Set(cols)];
    const rs = rows.filter(match); sel = { cols, rows: rs.map((r) => cols.map((c) => r[c])), keys: rs.map((r) => r[key]) }; aff = rs.length;
    return { kind, table: t, aff, rows, marks, sel, deleted, noWhere: false, sql: sqlOf(st, schema) };
  }
  if (kind === 'INSERT') {
    const v = g('INSERT').v; const r = {}; tbl.cols.forEach((c) => { const x = lit(v['i_' + c.n]); r[c.n] = c.t === 'num' ? Number(x) : String(x); });
    if (tbl.cols.some((c) => c.t === 'num' && Number.isNaN(r[c.n]))) throw new SqlErr('Tipe data keliru', 'Kolom angka harus diisi angka.', 0);
    const dup = rows.find((x) => x[key] === r[key]);
    if (dup) throw new SqlErr(`${key} sudah dipakai`, `Sudah ada baris dengan ${key} ${r[key]}. Kolom ${key} adalah kunci, jadi nilainya tidak boleh kembar.`, 0, 'kaget');
    rows.push(r); marks[r[key]] = 'ins'; aff = 1;
  }
  if (kind === 'UPDATE') {
    const v = g('UPDATE').v; const nv = lit(v.v);
    rows.forEach((r) => { if (match(r)) { r[v.c] = colT(v.c) === 'num' ? Number(nv) : String(nv); marks[r[key]] = 'upd'; aff++; } });
  }
  let next = rows;
  if (kind === 'DELETE') { deleted = rows.filter(match); deleted.forEach((r) => (marks[r[key]] = 'del')); aff = deleted.length; next = rows.filter((r) => !match(r)); }
  return { kind, table: t, aff, rows: next, marks, sel, deleted, noWhere: (kind === 'UPDATE' || kind === 'DELETE') && !conds.length, sql: sqlOf(st, schema) };
}

/* ---------- status database kasus ---------- */
export const schemaOf = (cs) => Object.fromEntries(Object.entries(cs.tables).map(([k, v]) => [k, { cols: v.cols }]));
export const initialDb = (cs) => Object.fromEntries(Object.entries(cs.tables).map(([k, v]) => [k, clone(v.rows)]));
export function targetDb(cs) {
  const db = initialDb(cs);
  Object.entries(cs.target || {}).forEach(([t, ch]) => {
    const key = keyCol(cs.tables[t]).n;
    if (ch.add) db[t].push(...clone(ch.add));
    if (ch.set) db[t] = db[t].map((r) => (ch.set[r[key]] ? { ...r, ...ch.set[r[key]] } : r));
    if (ch.del) db[t] = db[t].filter((r) => !ch.del.includes(r[key]));
  });
  return db;
}
const sortBy = (rows, key) => [...rows].sort((a, b) => (a[key] > b[key] ? 1 : -1));
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function dbDone(cs, db) {
  const tgt = targetDb(cs);
  return Object.keys(cs.tables).every((t) => { const k = keyCol(cs.tables[t]).n; return same(sortBy(db[t], k), sortBy(tgt[t], k)); });
}

// Perubahan DML diterima hanya jika setiap baris yang berubah sama dengan keadaan yang benar.
export function judge(cs, before, res) {
  const t = res.table; const k = keyCol(cs.tables[t]).n; const tgt = targetDb(cs)[t];
  const byKey = (rows) => Object.fromEntries(rows.map((r) => [r[k], r]));
  const B = byKey(before[t]), A = byKey(res.rows), G = byKey(tgt);
  const changed = [...new Set([...Object.keys(B), ...Object.keys(A)])].filter((x) => !same(B[x], A[x]));
  if (!changed.length) return { ok: true, noop: true };
  const bad = changed.filter((x) => !same(A[x], G[x]));
  if (!bad.length) return { ok: true };
  const nm = (x) => (B[x] || A[x])?.nama || (B[x] || A[x])?.petani || x;
  let msg;
  if (res.noWhere) msg = `${res.kind} tanpa WHERE mengenai ${res.aff} baris sekaligus. Si Lup memulihkan database dari cadangan.`;
  else if (res.kind === 'INSERT') msg = 'Baris baru belum sama dengan isi nota. Si Lup membatalkan INSERT-nya. Cocokkan lagi setiap nilai dengan gambar bukti.';
  else if (res.kind === 'DELETE') msg = `Kueri ini ikut menghapus data asli (${bad.map(nm).slice(0, 3).join(', ')}). Si Lup memulihkan database.`;
  else if (res.kind === 'UPDATE' && bad.some((x) => same(B[x], G[x]))) msg = `Kueri ini mengubah ${res.aff} baris, termasuk baris yang datanya sudah benar. Si Lup memulihkan database.`;
  else msg = 'Nilai barunya belum sama dengan bukti. Si Lup memulihkan database. Cek lagi angkanya.';
  return { ok: false, msg, bad };
}
