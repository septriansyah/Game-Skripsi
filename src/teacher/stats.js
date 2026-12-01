import { CASES, caseStats } from '../desk/cases';

const solvedOf = (g) => (g.v === 3 ? g.solved || {} : {});
export const solvedCount = (g) => Object.keys(solvedOf(g)).length;
export const pct = (g) => Math.round((solvedCount(g) / CASES.length) * 100);
export const isLive = (g) => Date.now() - (g.updatedAt || 0) < 2 * 60 * 1000;
export const ago = (t) => { if (!t) return '–'; const s = Math.round((Date.now() - t) / 1000); if (s < 60) return 'baru saja'; if (s < 3600) return Math.round(s / 60) + ' mnt lalu'; if (s < 86400) return Math.round(s / 3600) + ' jam lalu'; return new Date(t).toLocaleDateString('id-ID'); };
export const caseScore = (g, id) => solvedOf(g)[id]?.score ?? null;
export const totalOf = (g) => Object.values(solvedOf(g)).reduce((a, s) => a + (s.score || 0), 0);
// Nilai akhir = rata-rata skor kasus yang sudah selesai
export function finalScore(g) { const v = Object.values(solvedOf(g)).map((s) => s.score); return v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length) : null; }
export function currentLabel(g) {
  if (g.v !== 3) return 'Belum mulai';
  if (solvedCount(g) === CASES.length) return 'Semua kasus selesai';
  const c = CASES.find((x) => !solvedOf(g)[x.id]);
  return `Kasus ${c.n} · ${c.title}`;
}
export const mistakesOf = (g) => CASES.reduce((a, c) => a + (g.v === 3 ? caseStats(g, c.id).mistakes : 0), 0);
export const wrongArrestsOf = (g) => CASES.reduce((a, c) => a + (g.v === 3 ? caseStats(g, c.id).wrongArrest : 0), 0);

function esc(v) {
  let s = String(v ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t]/.test(s) && !/^-?\d+(\.\d+)?$/.test(s)) s = "'" + s; // cegah rumus Excel dari isian siswa
  return /[";]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
export function toCSV(cls, groups) {
  const head = ['Kelompok', 'Anggota', 'Kasus selesai', ...CASES.map((c) => `Skor kasus ${c.n}`), 'Skor total', 'Nilai akhir (rata-rata)', 'Kesalahan data', 'Salah tangkap', ...CASES.map((c) => `Catatan kasus ${c.n}`)];
  const rows = groups.map((g) => [g.name, g.members, solvedCount(g), ...CASES.map((c) => caseScore(g, c.id) ?? ''), totalOf(g), finalScore(g) ?? '', mistakesOf(g), wrongArrestsOf(g), ...CASES.map((c) => (g.v === 3 ? g.notes?.[c.id] : '') || '')]);
  return '﻿sep=;\r\n' + [head, ...rows].map((r) => r.map(esc).join(';')).join('\r\n');
}
