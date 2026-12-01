import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { watchGroup, watchClass, patchGroup, logEvent } from '../lib/db';
import { freshGroup } from '../desk/cases';
import { clone } from '../desk/engine';
import { sfx, useToast } from '../components/ui';

const Ctx = createContext(null);
export const useGame = () => useContext(Ctx);

// Data lama (versi papan Kasus 2) tidak dipakai lagi: kelompok mulai dari awal di versi desktop.
const merge = (remote) => (remote && remote.v === 3 ? { ...freshGroup(), ...remote } : { ...freshGroup(), ...(remote ? { uid: remote.uid, name: remote.name, members: remote.members, classCode: remote.classCode, resetAt: remote.resetAt } : {}) });

export function GameProvider({ code, gid, children }) {
  const [g, setG] = useState(null);
  const [cls, setCls] = useState(undefined);
  const gRef = useRef(null);
  const timer = useRef(null);
  const toast = useToast();

  useEffect(() => watchClass(code, setCls), [code]);
  useEffect(() => watchGroup(code, gid, (remote) => {
    if (!remote) { setG(null); gRef.current = null; return; }
    const cur = gRef.current;
    if (!cur || (remote.resetAt || 0) > (cur.resetAt || 0)) { const base = merge(remote); gRef.current = base; setG(base); }
  }), [code, gid]);

  const flush = useCallback(() => {
    clearTimeout(timer.current);
    const cur = gRef.current; if (!cur) return;
    const { grading, id, ...rest } = cur; // eslint-disable-line no-unused-vars
    patchGroup(code, gid, { ...rest, updatedAt: Date.now() }).catch(() => toast('Gagal menyimpan. Periksa koneksi.', 'i-print'));
  }, [code, gid, toast]);

  const update = useCallback((fn, now) => {
    const next = clone(gRef.current); fn(next); gRef.current = next; setG(next);
    clearTimeout(timer.current); timer.current = setTimeout(flush, now ? 0 : 700);
  }, [flush]);
  useEffect(() => () => { clearTimeout(timer.current); }, []);
  useEffect(() => { const h = () => flush(); window.addEventListener('beforeunload', h); return () => window.removeEventListener('beforeunload', h); }, [flush]);

  const log = useCallback((ev) => { logEvent(code, gid, ev).catch(() => {}); }, [code, gid]);
  const sound = useCallback((t) => sfx(t, gRef.current?.sfx !== false), []);
  const api = useMemo(() => ({ code, gid, g, cls, update, log, toast, sound, flush }), [code, gid, g, cls, update, log, toast, sound, flush]);
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>;
}
