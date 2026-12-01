import React from 'react';
import { lupMarkup } from '../components/Art';
import { PEOPLE } from './cases';

const INK = '#1D2540';
const Lup = ({ x, y, s, mood = 'netral', flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} dangerouslySetInnerHTML={{ __html: lupMarkup(mood) }} />
);
const Sack = ({ x, y, w = 120, h = 80, c = '#EDE3C8', d = '#CDBF9C', band = '#C23B3F' }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M6 ${h * 0.25} Q0 ${h} 14 ${h} L${w - 14} ${h} Q${w} ${h} ${w - 6} ${h * 0.25} Q${w / 2} ${-h * 0.12} 6 ${h * 0.25}Z`} fill={c} stroke={d} strokeWidth="3" />
    <rect x={w * 0.2} y={h * 0.45} width={w * 0.6} height={h * 0.16} fill={band} opacity=".85" />
    <path d={`M${w * 0.18} ${h * 0.2} L${w * 0.82} ${h * 0.2}`} stroke={d} strokeWidth="2" strokeDasharray="4 4" />
  </g>
);

/* ======================= WALLPAPER (1600x900) ======================= */
function Gudang() {
  return (
    <>
      <rect width="1600" height="900" fill="#2F3344" />
      <rect y="640" width="1600" height="260" fill="#25262F" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={i * 210 - 20} y="0" width="18" height="640" fill="#272A38" />)}
      <rect y="70" width="1600" height="26" fill="#3B3426" /><rect y="96" width="1600" height="6" fill="#2A2419" />
      {/* jendela + bulan */}
      <rect x="560" y="150" width="200" height="140" rx="6" fill="#1B2140" stroke="#4A4538" strokeWidth="10" />
      <circle cx="700" cy="200" r="28" fill="#F3E9C6" /><circle cx="712" cy="192" r="26" fill="#1B2140" />
      <path d="M660 150v140M560 220h200" stroke="#4A4538" strokeWidth="6" />
      {/* pintu belakang (rolling door) setengah terbuka */}
      <rect x="880" y="250" width="380" height="390" fill="#14161F" />
      <path d="M880 250h380v220H880z" fill="#5C6373" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x="880" y={258 + i * 21} width="380" height="3" fill="#475061" />)}
      <rect x="868" y="236" width="404" height="20" fill="#3B3426" />
      <path d="M880 470 L820 900 L1500 900 L1260 470Z" fill="#E9E2C6" opacity=".09" />
      {/* lampu gantung */}
      <path d="M380 102v90" stroke="#191B24" strokeWidth="3" /><path d="M350 192h60l-12 22h-36z" fill="#4A4F60" /><circle cx="380" cy="216" r="8" fill="#FFE7A0" />
      <path d="M380 216 L240 640 L520 640Z" fill="#FFE7A0" opacity=".08" />
      {/* tumpukan karung */}
      <rect x="300" y="600" width="420" height="22" fill="#6B4A2B" /><rect x="300" y="622" width="420" height="10" fill="#4E351F" />
      {[[310, 530], [430, 530], [550, 530], [370, 460], [490, 460]].map(([x, y], i) => <Sack key={i} x={x} y={y} w={120} h={76} />)}
      <rect x="1320" y="580" width="220" height="20" fill="#6B4A2B" />
      {[[1330, 510], [1430, 510]].map(([x, y], i) => <Sack key={i} x={x} y={y} w={100} h={72} />)}
      {/* troli */}
      <g transform="translate(980 560)"><rect width="150" height="26" rx="4" fill="#7A8090" /><path d="M150 0 L190 -70" stroke="#7A8090" strokeWidth="8" strokeLinecap="round" /><circle cx="22" cy="40" r="14" fill="#191B24" /><circle cx="128" cy="40" r="14" fill="#191B24" /></g>
      <Lup x={1190} y={520} s={3.4} mood="kaget" />
    </>
  );
}
function Toko() {
  const shelf = (y) => (
    <g key={y}>
      <rect x="420" y={y} width="760" height="14" fill="#8A5A34" />
      {Array.from({ length: 12 }, (_, i) => {
        const x = 440 + i * 62; const t = i % 4;
        return t === 0 ? <rect key={i} x={x} y={y - 70} width="44" height="70" rx="6" fill="#E8B623" stroke="#B88A12" strokeWidth="3" />
          : t === 1 ? <g key={i}><rect x={x + 10} y={y - 84} width="24" height="84" rx="8" fill="#F2C95C" opacity=".9" /><rect x={x + 14} y={y - 96} width="16" height="14" fill="#C23B3F" /></g>
            : t === 2 ? <rect key={i} x={x} y={y - 56} width="48" height="56" rx="4" fill="#5B8C5A" stroke="#3F6B3E" strokeWidth="3" />
              : <rect key={i} x={x} y={y - 64} width="46" height="64" rx="4" fill="#E9E1CF" stroke="#C9BFA8" strokeWidth="3" />;
      })}
    </g>
  );
  return (
    <>
      <rect width="1600" height="900" fill="#F1E4C8" />
      <rect y="0" width="1600" height="120" fill="#E5D3AE" />
      <rect x="560" y="26" width="480" height="70" rx="10" fill="#2F6B4A" /><text x="800" y="73" textAnchor="middle" fill="#F7EFD9" fontFamily="Lilita One, sans-serif" fontSize="40">KOPDES SUKAMAJU</text>
      <rect x="1240" y="170" width="260" height="300" rx="8" fill="#BFE3F2" stroke="#8A5A34" strokeWidth="14" />
      <circle cx="1440" cy="230" r="34" fill="#FFD66B" /><path d="M1240 400 Q1330 350 1500 390 V470 H1240Z" fill="#8FC27A" />
      {shelf(300)}{shelf(450)}
      {/* meja kasir */}
      <rect y="620" width="1600" height="280" fill="#C99A62" />
      <rect x="300" y="560" width="900" height="70" fill="#A7774A" /><rect x="300" y="630" width="900" height="270" fill="#8A5A34" />
      <rect x="320" y="650" width="860" height="10" fill="#6E4527" />
      {/* mesin kasir */}
      <g transform="translate(820 440)"><path d="M0 120 L20 20 H200 L220 120Z" fill="#3E4558" /><rect x="40" y="0" width="140" height="44" rx="6" fill="#1B2034" /><rect x="56" y="10" width="108" height="24" rx="3" fill="#7BD88F" opacity=".85" />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={r + '-' + c} x={44 + c * 34} y={58 + r * 18} width="26" height="12" rx="3" fill="#D9DDE8" />))}</g>
      {/* toples permen */}
      {[400, 480, 560].map((x, i) => <g key={x}><rect x={x} y="500" width="60" height="64" rx="12" fill="#DFF1F7" opacity=".75" stroke="#9CC7D6" strokeWidth="3" /><rect x={x + 6} y="530" width="48" height="30" rx="8" fill={['#E07A9B', '#E8B623', '#5B8C5A'][i]} opacity=".8" /><rect x={x + 8} y="490" width="44" height="12" rx="4" fill="#C23B3F" /></g>)}
      <Lup x={1180} y={540} s={3.3} mood="bingung" />
    </>
  );
}
function Jemur() {
  return (
    <>
      <rect width="1600" height="900" fill="#BFE3F2" />
      <circle cx="1380" cy="140" r="70" fill="#FFE08A" />
      <path d="M0 420 Q300 300 620 400 T1260 380 T1600 400 V560 H0Z" fill="#8FB7A0" />
      <path d="M0 470 Q400 400 820 470 T1600 450 V600 H0Z" fill="#79A86B" />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${520 + i * 14} Q800 ${500 + i * 14} 1600 ${520 + i * 14}`} stroke="#6A9A5C" strokeWidth="3" fill="none" opacity=".7" />)}
      <rect y="600" width="1600" height="300" fill="#D8C9A8" />
      {/* terpal + gabah */}
      <path d="M300 640 L1100 640 L1180 860 L220 860Z" fill="#2E6FB0" />
      <path d="M340 660 L1070 660 L1140 840 L260 840Z" fill="#E7B84A" />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={300 + ((i * 97) % 820)} cy={680 + ((i * 53) % 150)} r="3" fill="#C9962E" />)}
      {/* timbangan */}
      <g transform="translate(1150 560)"><rect x="0" y="150" width="240" height="40" rx="6" fill="#6E7584" /><rect x="10" y="140" width="220" height="14" rx="4" fill="#9AA1B0" />
        <rect x="200" y="0" width="14" height="150" fill="#4A5060" /><rect x="160" y="-10" width="110" height="64" rx="8" fill="#2D3242" /><rect x="172" y="2" width="86" height="34" rx="4" fill="#9ED8A6" />
        <Sack x={30} y={68} w={110} h={76} c="#E9DFC4" band="#2E6FB0" /></g>
      {/* caping di tiang */}
      <path d="M180 380 V640" stroke="#7A5A35" strokeWidth="10" /><path d="M110 400 L180 350 L250 400Z" fill="#E2C27A" stroke="#B8963E" strokeWidth="4" />
      <Lup x={1260} y={520} s={3} mood="senang" />
    </>
  );
}
function Kantor() {
  const paper = (x, y, r, w = 90, h = 110) => <g key={x + '-' + y} transform={`translate(${x} ${y}) rotate(${r})`}><rect width={w} height={h} fill="#FBF6E8" />{[18, 32, 46, 60, 74].map((ly) => <rect key={ly} x="12" y={ly} width={w - 24} height="5" fill="#D9CFB7" />)}<circle cx={w / 2} cy="6" r="6" fill="#C23B3F" /></g>;
  return (
    <>
      <rect width="1600" height="900" fill="#E9DFC9" />
      <rect y="660" width="1600" height="240" fill="#B9946A" />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={i * 210} y="660" width="4" height="240" fill="#A47F57" />)}
      {/* papan gabus dengan benang merah */}
      <rect x="380" y="120" width="560" height="380" rx="10" fill="#C99A62" stroke="#8A5A34" strokeWidth="14" />
      {paper(420, 160, -4)}{paper(560, 150, 3)}{paper(700, 170, -2)}{paper(470, 320, 2, 110, 90)}{paper(660, 330, -3, 120, 100)}{paper(820, 300, 4, 80, 120)}
      <path d="M465 166 L605 156 L745 176 L525 326 L720 336 L860 306" stroke="#C23B3F" strokeWidth="3" fill="none" />
      {/* jendela desa */}
      <rect x="1040" y="140" width="300" height="230" rx="6" fill="#BFE3F2" stroke="#8A5A34" strokeWidth="12" />
      <path d="M1046 300 Q1120 250 1200 290 T1334 280 V364 H1046Z" fill="#8FC27A" /><path d="M1100 310 l26 -24 l26 24 v26 h-52z" fill="#E8DCC0" /><path d="M1096 312 l30 -28 l30 28" fill="#C23B3F" />
      <path d="M1190 140v230M1040 255h300" stroke="#8A5A34" strokeWidth="6" />
      {/* lemari arsip */}
      <rect x="140" y="380" width="170" height="290" rx="6" fill="#6E7584" />{[0, 1, 2].map((i) => <g key={i}><rect x="156" y={396 + i * 90} width="138" height="78" rx="4" fill="#858C9B" /><rect x="205" y={424 + i * 90} width="40" height="10" rx="5" fill="#C9CED8" /></g>)}
      {/* meja + komputer */}
      <rect x="520" y="600" width="620" height="30" fill="#7A5434" /><rect x="540" y="630" width="24" height="200" fill="#5E3F25" /><rect x="1096" y="630" width="24" height="200" fill="#5E3F25" />
      <g transform="translate(760 440)"><rect width="190" height="150" rx="12" fill="#D9D2BF" /><rect x="16" y="14" width="158" height="110" rx="6" fill="#26325A" /><rect x="30" y="30" width="80" height="8" fill="#7BD88F" /><rect x="30" y="46" width="110" height="8" fill="#7BD88F" opacity=".6" /><rect x="70" y="150" width="50" height="14" fill="#BFB7A2" /></g>
      <circle cx="1420" cy="120" r="48" fill="#FBF6E8" stroke="#8A5A34" strokeWidth="8" /><path d="M1420 120 V88 M1420 120 L1444 132" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <Lup x={1230} y={540} s={3.2} mood="netral" />
    </>
  );
}
const WALLS = { gudang: Gudang, toko: Toko, jemur: Jemur, kantor: Kantor };
export const WALL_NAMES = { gudang: 'Gudang beras', toko: 'Toko Kopdes', jemur: 'Lantai jemur gabah', kantor: 'Kantor administrasi' };
export function Wallpaper({ kind = 'gudang', className }) {
  const W = WALLS[kind] || Gudang;
  return <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><W /></svg>;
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
