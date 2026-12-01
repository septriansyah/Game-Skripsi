import React from 'react';
import { lupMarkup } from '../components/Art';
import { PEOPLE } from './cases';
import papanUrl from './wall-papan.jpg';

const INK = '#1D2540';
const Sack = ({ x, y, w = 120, h = 80, c = '#EDE3C8', d = '#CDBF9C', band = '#C23B3F' }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M6 ${h * 0.25} Q0 ${h} 14 ${h} L${w - 14} ${h} Q${w} ${h} ${w - 6} ${h * 0.25} Q${w / 2} ${-h * 0.12} 6 ${h * 0.25}Z`} fill={c} stroke={d} strokeWidth="3" />
    <rect x={w * 0.2} y={h * 0.45} width={w * 0.6} height={h * 0.16} fill={band} opacity=".85" />
    <path d={`M${w * 0.18} ${h * 0.2} L${w * 0.82} ${h * 0.2}`} stroke={d} strokeWidth="2" strokeDasharray="4 4" />
  </g>
);

/* ======================= WALLPAPER ======================= */
// Satu latar vektor untuk semua kasus: Koperasi Desa Merah Putih di bukit hijau. Tajam di layar ukuran apa pun.
const Cloud = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx="0" cy="18" rx="92" ry="26" fill="#E6F0FB" />
    <circle cx="-44" cy="6" r="30" fill="#fff" /><circle cx="-6" cy="-10" r="40" fill="#fff" /><circle cx="38" cy="2" r="32" fill="#fff" /><circle cx="70" cy="14" r="20" fill="#fff" />
    <ellipse cx="0" cy="22" rx="88" ry="16" fill="#fff" />
  </g>
);
const Streak = ({ x, y, w, r = -8, o = 0.75 }) => <ellipse cx={x} cy={y} rx={w} ry={w / 12} fill="#fff" opacity={o} filter="url(#kd-soft)" transform={`rotate(${r} ${x} ${y})`} />;
const KopLogo = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 -22 L24 -2 V22 H-24 V-2Z" fill="#C8102E" />
    <path d="M0 -12 L13 0 V14 H-13 V0Z" fill="#fff" />
    <rect x="-5" y="2" width="10" height="12" fill="#C8102E" />
  </g>
);
function KopdesScene() {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="wall-svg">
      <defs>
        <filter id="kd-soft" x="-20%" y="-200%" width="140%" height="500%"><feGaussianBlur stdDeviation="14" /></filter>
        <linearGradient id="kd-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B4FC4" /><stop offset=".45" stopColor="#2F7BE3" /><stop offset=".72" stopColor="#7DB4F0" /><stop offset="1" stopColor="#CFE4F7" /></linearGradient>
        <linearGradient id="kd-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6CC43A" /><stop offset=".5" stopColor="#3E9A22" /><stop offset="1" stopColor="#2D7A18" /></linearGradient>
        <linearGradient id="kd-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4FA82A" /><stop offset="1" stopColor="#23631A" /></linearGradient>
        <linearGradient id="kd-light" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".22" /><stop offset=".6" stopColor="#fff" stopOpacity="0" /></linearGradient>
        <linearGradient id="kd-side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#DCDDE2" /><stop offset="1" stopColor="#C4C6CE" /></linearGradient>
      </defs>
      {/* langit dan awan */}
      <rect width="1600" height="900" fill="url(#kd-sky)" />
      <Streak x={260} y={70} w={260} r={-10} o={0.45} /><Streak x={760} y={140} w={320} r={12} o={0.5} /><Streak x={1200} y={70} w={280} r={-5} o={0.4} /><Streak x={1000} y={240} w={220} r={8} o={0.3} />
      <Cloud x={380} y={250} s={0.8} /><Cloud x={850} y={300} s={1.05} /><Cloud x={1300} y={200} s={0.9} /><Cloud x={1520} y={360} s={0.7} o={0.95} /><Cloud x={560} y={420} s={0.6} o={0.9} /><Cloud x={1120} y={430} s={0.75} o={0.95} />
      {/* gunung jauh */}
      <path d="M1040 570 L1180 520 L1260 548 L1360 500 L1480 540 L1600 515 V600 H1040Z" fill="#7C9FC6" opacity=".75" />
      {/* bukit utama */}
      <path d="M0 610 C 260 520, 560 500, 900 560 C 1120 600, 1340 590, 1600 580 V900 H0Z" fill="url(#kd-hill)" />
      <path d="M0 610 C 260 520, 560 500, 900 560 C 700 540, 300 560, 0 660Z" fill="url(#kd-light)" />
      {/* barisan pohon di belakang kantor */}
      {[[1090, 585, 30], [1130, 570, 38], [1180, 582, 28], [1250, 566, 42], [1310, 584, 30], [1370, 572, 36], [1430, 590, 26]].map(([x, y, r], i) => <g key={i}><rect x={x - 3} y={y} width="6" height="30" fill="#4A3A24" /><circle cx={x} cy={y} r={r} fill={i % 2 ? '#2E6B1F' : '#3A7D26'} /><circle cx={x - r / 3} cy={y - r / 3} r={r / 2.4} fill="#4E9431" opacity=".7" /></g>)}
      {/* lereng depan */}
      <path d="M0 760 C 380 690, 900 700, 1600 730 V900 H0Z" fill="url(#kd-front)" />
      {Array.from({ length: 120 }, (_, i) => { const x = (i * 137) % 1600; const y = 740 + ((i * 53) % 150); return <path key={i} d={`M${x} ${y} l4 -14 M${x + 6} ${y} l-2 -11`} stroke="#5DB338" strokeWidth="2" opacity=".45" strokeLinecap="round" />; })}

      {/* tiang dan bendera merah putih */}
      <rect x="716" y="432" width="7" height="282" fill="#E8E8EC" /><rect x="719" y="432" width="2" height="282" fill="#A9ABB4" /><circle cx="719.5" cy="430" r="7" fill="#D9B44A" />
      <path d="M723 442 C 760 432, 790 452, 830 440 V476 C 790 488, 760 468, 723 478Z" fill="#E0202E" />
      <path d="M723 478 C 760 468, 790 488, 830 476 V512 C 790 524, 760 504, 723 514Z" fill="#FBFBFD" />
      <path d="M723 442 C 760 432, 790 452, 830 440 V512 C 790 524, 760 504, 723 514Z" fill="none" stroke="#C9CBD3" strokeWidth="1" />

      {/* gedung Koperasi Desa Merah Putih */}
      <g transform="translate(780 0)">
        <ellipse cx="190" cy="718" rx="250" ry="16" fill="#1F5A14" opacity=".35" />
        {/* dinding samping (perspektif) */}
        <path d="M300 520 L400 548 V706 L300 712Z" fill="url(#kd-side)" />
        <path d="M300 506 L410 538 L404 552 L300 522Z" fill="#B8202C" />
        <rect x="318" y="580" width="30" height="40" fill="#7A2A2A" /><rect x="358" y="590" width="26" height="36" fill="#7A2A2A" />
        {/* dinding depan dengan atap pelana */}
        <path d="M60 560 L180 440 L300 560 V712 H60Z" fill="#F7F7F9" />
        <path d="M44 566 L180 428 L316 566" fill="none" stroke="#C8102E" strokeWidth="16" strokeLinejoin="round" strokeLinecap="round" />
        <path d="M44 566 L180 428 L316 566" fill="none" stroke="#9E0C22" strokeWidth="4" strokeLinejoin="round" transform="translate(0 7)" opacity=".5" />
        {/* papan nama di gevel */}
        <KopLogo x={180} y={505} s={1.1} />
        <text x="180" y="560" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="22" fill="#C8102E">KOPERASI</text>
        <text x="180" y="584" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="17" fill="#C8102E">DESA MERAH PUTIH</text>
        {/* teras */}
        <rect x="48" y="598" width="264" height="14" fill="#C8102E" /><rect x="48" y="612" width="264" height="5" fill="#9E0C22" />
        {[70, 130, 230, 290].map((x) => <rect key={x} x={x - 6} y="617" width="12" height="88" fill="#FBFBFD" stroke="#D5D6DC" />)}
        <rect x="150" y="634" width="60" height="78" fill="#8E1B24" /><path d="M180 634 V712" stroke="#6E141B" strokeWidth="2" />
        <rect x="88" y="640" width="40" height="38" fill="#8E1B24" /><rect x="232" y="640" width="40" height="38" fill="#8E1B24" />
        <path d="M88 659 H128 M108 640 V678 M232 659 H272 M252 640 V678" stroke="#C9A0A4" strokeWidth="2" />
        <rect x="44" y="696" width="272" height="16" fill="#C8102E" /><rect x="34" y="710" width="292" height="8" fill="#D9D9DE" />
        {[[40, 700], [330, 702]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="16" fill="#3E8A26" /><circle cx={x + 14} cy={y + 4} r="11" fill="#2F7020" /></g>)}
      </g>

      {/* papan penunjuk di halaman */}
      <g transform="translate(1176 590)">
        <rect x="14" y="70" width="8" height="64" fill="#7A2A2A" /><rect x="92" y="70" width="8" height="64" fill="#7A2A2A" />
        <rect x="0" y="0" width="114" height="80" rx="4" fill="#C8102E" /><rect x="6" y="6" width="102" height="68" rx="2" fill="#FBFBFD" />
        <KopLogo x={57} y={28} s={0.62} />
        <text x="57" y="54" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="11" fill="#C8102E">KOPERASI DESA</text>
        <text x="57" y="67" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="11" fill="#C8102E">MERAH PUTIH</text>
        <ellipse cx="57" cy="134" rx="60" ry="8" fill="#1F5A14" opacity=".35" />
      </g>
    </svg>
  );
}

const LUP_MOOD = { c1: 'kaget', c2: 'bingung', c3: 'senang', c4: 'netral', done: 'menang' };
export const WALLS = { lapangan: 'Lapangan Kopdes (ilustrasi)', papan: 'Papan nama Kopdes (foto)' };
// Pilihan "ikuti kasus": kasus 1 dan 3 memakai ilustrasi, kasus 2 dan 4 memakai foto.
export const wallFor = (choice, caseN) => (WALLS[choice] ? choice : caseN % 2 ? 'lapangan' : 'papan');
export function Wallpaper({ className, mood = 'senang', lup = true, kind = 'lapangan' }) {
  return (
    <div className={'wall ' + (className || '')} aria-hidden="true">
      {kind === 'papan' ? <img className="wall-img papan" src={papanUrl} alt="" /> : <KopdesScene />}
      {lup && <svg className="wall-lup" viewBox="0 0 120 120" dangerouslySetInnerHTML={{ __html: lupMarkup(LUP_MOOD[mood] || mood) }} />}
    </div>
  );
}

/* ======================= BARANG BUKTI (640x420) ======================= */
const Nota = ({ no, jam, barang, total }) => (
  <>
    <rect width="640" height="420" fill="#8A5A34" />
    <g transform="translate(170 26) rotate(-3)">
      <rect width="300" height="370" fill="#FBF7EA" /><path d="M0 370 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10 l15 10 l15 -10" fill="#FBF7EA" />
      <text x="150" y="40" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="18" fill={INK}>KOPDES SUKAMAJU</text>
      <path d="M24 56 H276" stroke="#C9BFA8" strokeDasharray="5 5" />
      <g fontFamily="Special Elite, monospace" fontSize="17" fill="#2B3A8C">
        <text x="24" y="92">No. nota</text><text x="276" y="92" textAnchor="end">{no}</text>
        <text x="24" y="126">Jam</text><text x="276" y="126" textAnchor="end">{jam}</text>
        <text x="24" y="172">{barang}</text>
        <text x="24" y="226" fontSize="15" fill="#5B6380">Total</text><text x="276" y="226" textAnchor="end" fontSize="22">{total}</text>
      </g>
      <path d="M24 244 H276" stroke="#C9BFA8" strokeDasharray="5 5" />
      <g transform="translate(150 306) rotate(-12)"><ellipse rx="86" ry="34" fill="none" stroke="#C23B3F" strokeWidth="4" opacity=".8" /><text textAnchor="middle" y="8" fontFamily="Special Elite, monospace" fontSize="22" fill="#C23B3F" opacity=".85">SHIFT SIANG</text></g>
    </g>
  </>
);
const Timbang = ({ id, kg }) => (
  <>
    <rect width="640" height="420" fill="#BFE3F2" /><path d="M0 230 Q320 180 640 230 V420 H0Z" fill="#79A86B" /><rect y="300" width="640" height="120" fill="#D8C9A8" />
    <rect x="120" y="300" width="300" height="40" rx="6" fill="#6E7584" /><rect x="130" y="290" width="280" height="14" rx="4" fill="#9AA1B0" />
    <Sack x={150} y={196} w={130} h={96} c="#E9DFC4" band="#2E6FB0" /><Sack x={250} y={206} w={120} h={86} c="#E9DFC4" band="#2E6FB0" />
    <rect x="452" y="150" width="18" height="190" fill="#4A5060" />
    <rect x="380" y="70" width="190" height="110" rx="12" fill="#2D3242" /><rect x="398" y="88" width="154" height="64" rx="6" fill="#9ED8A6" />
    <text x="475" y="136" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="40" fontWeight="700" fill="#1F3B22">{kg}</text>
    <text x="540" y="168" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="14" fill="#C9CED8">kg</text>
    <g transform="translate(60 60) rotate(-6)"><rect width="120" height="64" rx="4" fill="#FBF7EA" /><rect x="40" y="-8" width="40" height="16" fill="#E8DCA0" opacity=".9" /><text x="60" y="44" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="26" fill={INK}>#{id}</text></g>
  </>
);
function Cctv() {
  return (
    <>
      <defs><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" /><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .55  0 0 0 0 .5  0 0 0 .35 0" /><feComposite in2="SourceGraphic" operator="in" /></filter></defs>
      <rect width="640" height="420" fill="#3A4339" />
      <rect x="380" y="60" width="200" height="300" fill="#1E231F" /><rect x="372" y="50" width="216" height="14" fill="#2B312B" />
      <rect y="330" width="640" height="90" fill="#2E352E" />
      <g transform="translate(250 150)">
        <rect x="10" y="40" width="54" height="120" rx="20" fill="#121512" /><circle cx="37" cy="22" r="22" fill="#151815" />
        <path d="M12 16 Q37 -8 62 16 L70 22 H8Z" fill="#D8B232" /><path d="M60 70 L120 100" stroke="#121512" strokeWidth="16" strokeLinecap="round" />
        <rect x="18" y="160" width="16" height="30" fill="#121512" /><rect x="40" y="160" width="16" height="30" fill="#121512" />
      </g>
      <g transform="translate(360 240)"><rect width="150" height="20" fill="#59615A" /><Sack x={10} y={-56} w={70} h={56} c="#8E937F" d="#6B705F" band="#6B705F" /><Sack x={70} y={-50} w={70} h={50} c="#8E937F" d="#6B705F" band="#6B705F" /><circle cx="20" cy="30" r="11" fill="#111" /><circle cx="130" cy="30" r="11" fill="#111" /></g>
      <rect width="640" height="420" filter="url(#grain)" />
      {Array.from({ length: 42 }, (_, i) => <rect key={i} y={i * 10} width="640" height="2" fill="#000" opacity=".12" />)}
      <text x="20" y="36" fontFamily="JetBrains Mono, monospace" fontSize="20" fill="#E6F2E0">SEL 22:41:07</text>
      <text x="620" y="36" textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize="18" fill="#E6F2E0">CAM 2</text>
      <circle cx="604" cy="400" r="7" fill="#E0474C" />
    </>
  );
}
function Jejak() {
  return (
    <>
      <rect width="640" height="420" fill="#9C978A" />
      <path d="M220 0 H420 L640 420 H0Z" fill="#AAA597" />
      <rect x="240" y="20" width="160" height="110" fill="#3E4558" /><rect x="232" y="12" width="176" height="12" fill="#5B4A36" />
      <rect x="270" y="30" width="100" height="24" rx="4" fill="#E8DCC0" /><text x="320" y="47" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="12" fill={INK}>PINTU BELAKANG</text>
      {[-1, 1].map((s) => <path key={s} d={`M${320 + s * 150} 420 C ${320 + s * 120} 300, ${320 + s * 40} 220, ${320 + s * 34} 130`} stroke="#6B4A2B" strokeWidth="16" fill="none" strokeDasharray="22 10" opacity=".85" />)}
      {[[140, 360], [470, 330], [380, 250]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx="26" ry="12" fill="#6B4A2B" opacity=".5" />)}
    </>
  );
}
function Kunci() {
  return (
    <>
      <rect width="640" height="420" fill="#4A4F60" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x="0" y={i * 48} width="640" height="3" fill="#3D4252" />)}
      <circle cx="170" cy="170" r="110" fill="#FBF6E8" stroke="#2B2F3B" strokeWidth="12" />
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <rect key={i} x={170 + Math.sin(a) * 88 - 3} y={170 - Math.cos(a) * 88 - 8} width="6" height="16" fill={INK} transform={`rotate(${i * 30} ${170 + Math.sin(a) * 88} ${170 - Math.cos(a) * 88})`} />; })}
      <path d="M170 170 L170 100 M170 170 L110 135" stroke={INK} strokeWidth="9" strokeLinecap="round" /><circle cx="170" cy="170" r="9" fill="#C23B3F" />
      <rect x="380" y="150" width="200" height="30" rx="6" fill="#8A8F9C" /><rect x="420" y="130" width="20" height="70" fill="#6E7380" />
      <path d="M440 210 v-40 a40 40 0 0 1 80 0 v40" stroke="#B9BEC9" strokeWidth="14" fill="none" />
      <rect x="420" y="205" width="120" height="110" rx="14" fill="#E8B623" stroke="#B88A12" strokeWidth="5" /><circle cx="480" cy="250" r="12" fill="#5E4A12" /><rect x="474" y="252" width="12" height="28" fill="#5E4A12" />
      <g transform="translate(540 300) rotate(14)"><rect width="76" height="44" rx="6" fill="#FBF6E8" /><circle cx="12" cy="22" r="5" fill="#4A4F60" /><text x="44" y="30" textAnchor="middle" fontFamily="Special Elite, monospace" fontSize="18" fill={INK}>22.00</text></g>
    </>
  );
}
function Lahan() {
  return (
    <>
      <rect width="640" height="420" fill="#CFE6EF" /><path d="M0 200 Q160 160 320 190 T640 180 V420 H0Z" fill="#8FB07A" /><rect y="280" width="640" height="140" fill="#7A9A62" />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${(i * 61) % 640} ${300 + ((i * 37) % 110)} l8 -26 l6 24 l8 -20 l4 22`} stroke="#4E6E3E" strokeWidth="4" fill="none" />)}
      <g transform="translate(460 120)"><path d="M20 0 V200" stroke="#6B5A3A" strokeWidth="12" /><path d="M20 30 Q-40 -10 -70 40 M20 30 Q80 -20 110 30 M20 60 Q-30 50 -50 100" stroke="#5E8A3E" strokeWidth="26" fill="none" strokeLinecap="round" /></g>
      <g transform="translate(130 170)"><rect x="40" y="40" width="12" height="150" fill="#7A5A35" /><rect width="110" height="56" rx="4" fill="#E8DCC0" stroke="#7A5A35" strokeWidth="5" /><text x="55" y="38" textAnchor="middle" fontFamily="Lilita One, sans-serif" fontSize="30" fill={INK}>RT 09</text></g>
    </>
  );
}
const Ktp = ({ x, y, nama, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <rect width="260" height="164" rx="10" fill="#BFD8EE" stroke="#7FA4C8" strokeWidth="3" />
    <rect x="16" y="14" width="228" height="14" rx="3" fill="#7FA4C8" />
    <rect x="178" y="44" width="66" height="84" rx="4" fill="#E9EEF4" /><circle cx="211" cy="74" r="16" fill="#8A97A8" /><path d="M186 124 q25 -34 50 0" fill="#8A97A8" />
    <text x="16" y="56" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#3D4A60">NIK</text>
    <rect x="12" y="62" width="150" height="24" rx="4" fill="#FFE08A" />
    <text x="18" y="80" fontFamily="JetBrains Mono, monospace" fontSize="16" fontWeight="700" fill={INK}>3205110101</text>
    <text x="16" y="108" fontFamily="JetBrains Mono, monospace" fontSize="12" fill="#3D4A60">Nama</text>
    <text x="16" y="128" fontFamily="JetBrains Mono, monospace" fontSize="15" fill={INK}>{nama}</text>
  </g>
);
function KtpPair() {
  return (<><rect width="640" height="420" fill="#8A5A34" /><Ktp x={40} y={70} nama="Pak Karta" r={-4} /><Ktp x={330} y={140} nama="Pak Rahmat" r={5} /><path d="M196 140 Q320 110 420 214" stroke="#C23B3F" strokeWidth="4" fill="none" strokeDasharray="8 6" /></>);
}
function Formulir() {
  const sig = 'M0 20 C10 -6 22 30 34 8 S54 -4 60 18 S80 30 92 4 L110 14';
  return (
    <>
      <rect width="640" height="420" fill="#6E7584" />
      {[[70, 50, -6], [210, 40, 2], [350, 60, 7]].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect width="220" height="300" fill="#FBF6E8" /><rect x="16" y="16" width="120" height="12" fill="#D9CFB7" />
          {[50, 74, 98, 122, 146].map((ly) => <rect key={ly} x="16" y={ly} width="188" height="6" fill="#E6DDC8" />)}
          <text x="16" y="200" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#5B6380">Didaftarkan oleh</text>
          <path d={sig} transform="translate(40 220)" stroke="#2B3A8C" strokeWidth="3" fill="none" />
          <ellipse cx="96" cy="232" rx="78" ry="30" fill="none" stroke="#C23B3F" strokeWidth="3" opacity=".85" />
        </g>
      ))}
    </>
  );
}
const EVID = {
  cctv: Cctv, jejak: Jejak, kunci: Kunci,
  nota118: () => <Nota no="118" jam="13.05" barang="Pupuk Urea 2 sak" total="Rp260.000" />,
  nota119: () => <Nota no="119" jam="13.40" barang="Minyak goreng 10 L" total="Rp380.000" />,
  nota120: () => <Nota no="120" jam="14.10" barang="Semen 4 sak" total="Rp600.000" />,
  timbang31: () => <Timbang id="31" kg="520" />, timbang34: () => <Timbang id="34" kg="480" />, timbang37: () => <Timbang id="37" kg="610" />,
  lahan: Lahan, ktp: KtpPair, formulir: Formulir,
};
export function Evidence({ art, className }) {
  const E = EVID[art] || Cctv;
  return <svg className={className} viewBox="0 0 640 420" role="img" aria-hidden="true"><E /></svg>;
}

/* ======================= POTRET ======================= */
export function Portrait({ who, size = '100%' }) {
  if (who === 'lup') return <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true" dangerouslySetInnerHTML={{ __html: lupMarkup('senang') }} />;
  const o = PEOPLE[who]?.look || {}; const s = o.skin || '#C98E62';
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden="true">
      <rect width="100" height="100" fill="#EFE6D2" />
      {o.long && <path d="M26 40 Q24 84 34 92 H66 Q76 84 74 40Z" fill={o.hair} />}
      <path d="M12 100 C12 80 28 72 50 72 C72 72 88 80 88 100Z" fill={o.shirt} />
      {!o.hijab && <rect x="44" y="62" width="12" height="12" fill={s} />}
      {o.hijab ? <path d="M22 62 Q18 20 50 18 Q82 20 78 62 Q80 82 70 88 L30 88 Q20 82 22 62Z" fill={o.hijab} /> : <ellipse cx="50" cy="36" rx="23" ry="17" fill={o.hair || '#2A2420'} />}
      <ellipse cx="50" cy={o.hijab ? 47 : 46} rx={o.hijab ? 17 : 19} ry={o.hijab ? 19 : 21} fill={s} />
      {o.cap && <path d="M27 36 Q50 12 73 36 L82 40 H24Z" fill={o.cap} />}
      <circle cx="43" cy="46" r="2.8" fill={INK} /><circle cx="57" cy="46" r="2.8" fill={INK} />
      {o.glasses && <g fill="none" stroke={INK} strokeWidth="1.8"><circle cx="43" cy="46" r="6" /><circle cx="57" cy="46" r="6" /><path d="M49 46h2" /></g>}
      {o.mustache && <path d="M42 53 Q50 49 58 53 Q50 55 42 53Z" fill="#3A2A20" />}
      <path d="M44 58 Q50 62 56 58" stroke="#5A2E1E" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ======================= IKON DESKTOP (64) ======================= */
const IC = {
  pesan: <><rect x="6" y="14" width="52" height="38" rx="4" fill="#FBF6E8" stroke={INK} strokeWidth="2.5" /><path d="M6 18 L32 36 L58 18" fill="none" stroke={INK} strokeWidth="2.5" /><circle cx="52" cy="14" r="8" fill="#C23B3F" /></>,
  data: <><rect x="6" y="10" width="52" height="44" rx="4" fill="#FBF6E8" stroke="#1D2540" strokeWidth="2.5" /><rect x="6" y="10" width="52" height="11" rx="4" fill="#2F6B4A" stroke="#1D2540" strokeWidth="2.5" />{[30, 39, 48].map((y) => <path key={y} d={`M6 ${y} H58`} stroke="#B9B09A" strokeWidth="2" />)}<path d="M22 21 V54 M40 21 V54" stroke="#B9B09A" strokeWidth="2" /><rect x="23" y="31" width="16" height="7" fill="#FFE08A" /></>,
  manual: <><path d="M10 10 h34 a6 6 0 0 1 6 6 v38 h-34 a6 6 0 0 1 -6 -6z" fill="#E8B623" stroke={INK} strokeWidth="2.5" /><path d="M16 10 v44" stroke={INK} strokeWidth="2.5" /><rect x="22" y="18" width="22" height="10" rx="2" fill="#26325A" /><path d="M50 54 h4 v-36" stroke={INK} strokeWidth="2.5" fill="#FBF6E8" /></>,
  bukti: <><path d="M6 18 h18 l5 -6 h12 l5 6 h12 v34 h-52z" fill="#7A8090" stroke={INK} strokeWidth="2.5" /><circle cx="32" cy="34" r="11" fill="#26325A" stroke="#FBF6E8" strokeWidth="3" /><rect x="46" y="22" width="6" height="4" fill="#FFE08A" /></>,
  cari: <><rect x="6" y="10" width="40" height="44" rx="3" fill="#FBF6E8" stroke={INK} strokeWidth="2.5" />{[20, 28, 36].map((y) => <rect key={y} x="12" y={y} width="28" height="3" fill="#B9C2D8" />)}<rect x="12" y="14" width="28" height="3" fill="#3B6FE0" /><circle cx="42" cy="40" r="10" fill="#DDEBFF" stroke={INK} strokeWidth="3" /><path d="M49 47 L58 56" stroke={INK} strokeWidth="5" strokeLinecap="round" /></>,
  catatan: <><rect x="12" y="10" width="40" height="46" rx="3" fill="#FFF1B8" stroke={INK} strokeWidth="2.5" />{[24, 32, 40].map((y) => <rect key={y} x="18" y={y} width="28" height="2.5" fill="#C9B45A" />)}{[18, 26, 34, 42].map((x) => <circle key={x} cx={x} cy="10" r="3" fill="#FBF6E8" stroke={INK} strokeWidth="2" />)}</>,
  tangkap: <><circle cx="20" cy="38" r="12" fill="none" stroke="#7A8090" strokeWidth="6" /><circle cx="44" cy="38" r="12" fill="none" stroke="#7A8090" strokeWidth="6" /><path d="M30 26 Q32 18 34 26" stroke={INK} strokeWidth="3" fill="none" /><path d="M24 14 L32 6 L40 14 L32 22Z" fill="#E8B623" stroke={INK} strokeWidth="2" /></>,
  peringkat: <><path d="M18 10 h28 v14 a14 14 0 0 1 -28 0z" fill="#E8B623" stroke={INK} strokeWidth="2.5" /><path d="M18 14 h-8 a8 8 0 0 0 8 10 M46 14 h8 a8 8 0 0 1 -8 10" fill="none" stroke={INK} strokeWidth="2.5" /><rect x="28" y="38" width="8" height="8" fill="#B88A12" /><rect x="20" y="46" width="24" height="8" rx="2" fill="#8A5A34" stroke={INK} strokeWidth="2" /></>,
  atur: <><circle cx="32" cy="32" r="16" fill="#B9C2D8" stroke={INK} strokeWidth="2.5" />{Array.from({ length: 8 }, (_, i) => <rect key={i} x="28" y="6" width="8" height="12" rx="2" fill="#B9C2D8" stroke={INK} strokeWidth="2" transform={`rotate(${i * 45} 32 32)`} />)}<circle cx="32" cy="32" r="7" fill="#FBF6E8" stroke={INK} strokeWidth="2.5" /></>,
  keluar: <><circle cx="32" cy="32" r="24" fill="#C23B3F" stroke={INK} strokeWidth="2.5" /><path d="M32 16 v16" stroke="#FBF6E8" strokeWidth="5" strokeLinecap="round" /><path d="M22 24 a14 14 0 1 0 20 0" stroke="#FBF6E8" strokeWidth="4.5" fill="none" strokeLinecap="round" /></>,
};
export function DeskIcon({ name, size = 52 }) {
  return <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">{IC[name]}</svg>;
}
