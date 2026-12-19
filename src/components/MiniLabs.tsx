import { useState } from 'react';
import { Check, Minus, Plus, RotateCcw, Star, Volume2 } from 'lucide-react';
import type { MiniLabType } from '../types';
import { speakText } from '../utils/speech';

/* ----------------------------------------------------------
 * 1. Interactive Analog Clock Lab (Matematika Kelas 2)
 * -------------------------------------------------------- */
function MathClockLab() {
  const [hour, setHour] = useState(7);
  const [minute, setMinute] = useState(0);

  const hourAngle = (hour % 12) * 30 + minute * 0.5;
  const minuteAngle = minute * 6;
  const formattedHour = String(hour).padStart(2, '0');
  const formattedMinute = String(minute).padStart(2, '0');

  const spokenTime =
    minute === 0
      ? `Pukul ${hour} tepat`
      : minute === 30
        ? `Pukul setengah ${hour === 12 ? 1 : hour + 1}`
        : `Pukul ${hour} lewat ${minute} menit`;

  const changeMinute = (delta: number) => {
    let nextM = minute + delta;
    let nextH = hour;
    if (nextM >= 60) {
      nextM -= 60;
      nextH = nextH === 12 ? 1 : nextH + 1;
    } else if (nextM < 0) {
      nextM += 60;
      nextH = nextH === 1 ? 12 : nextH - 1;
    }
    setHour(nextH);
    setMinute(nextM);
  };

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
            Praktik Membaca Jam Analog
          </h4>
          <p className="text-base sm:text-sm text-[#4D665C]">
            Atur jam dan menit untuk melihat posisi jarum pendek dan panjang.
          </p>
        </div>
        <button
          type="button"
          onClick={() => speakText(spokenTime, 'id-ID')}
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-white border border-[#DCE6E0] text-[#0F6B4A] hover:bg-[#E6F2EC] inline-flex items-center gap-1.5 text-sm font-medium shrink-0 cursor-pointer"
          aria-label="Dengarkan waktu"
        >
          <Volume2 className="w-4 h-4" />
          <span className="hidden sm:inline">Dengar</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* SVG Analog Clock */}
        <div className="flex justify-center">
          <svg
            viewBox="0 0 220 220"
            className="w-52 h-52 sm:w-60 sm:h-60 drop-shadow-sm"
            role="img"
            aria-label={`Jam analog menunjukkan pukul ${formattedHour}:${formattedMinute}`}
          >
            <circle cx="110" cy="110" r="102" fill="#FFFFFF" stroke="#0F6B4A" strokeWidth="6" />
            <circle cx="110" cy="110" r="93" fill="none" stroke="#DCE6E0" strokeWidth="1" />

            {/* Hour ticks & numbers */}
            {Array.from({ length: 12 }).map((_, i) => {
              const num = i === 0 ? 12 : i;
              const angle = ((i * 30 - 90) * Math.PI) / 180;
              const tx = 110 + Math.cos(angle) * 73;
              const ty = 110 + Math.sin(angle) * 73;
              const x1 = 110 + Math.cos(angle) * 86;
              const y1 = 110 + Math.sin(angle) * 86;
              const x2 = 110 + Math.cos(angle) * 93;
              const y2 = 110 + Math.sin(angle) * 93;
              return (
                <g key={num}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#4D665C" strokeWidth="2.5" strokeLinecap="round" />
                  <text
                    x={tx}
                    y={ty}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#142921"
                    className="font-display font-bold text-[15px] tabular-nums"
                  >
                    {num}
                  </text>
                </g>
              );
            })}

            {/* Hour Hand (Jarum Pendek - Emerald) */}
            <line
              x1="110"
              y1="110"
              x2="110"
              y2="58"
              stroke="#0F6B4A"
              strokeWidth="7"
              strokeLinecap="round"
              transform={`rotate(${hourAngle} 110 110)`}
            />

            {/* Minute Hand (Jarum Panjang - Gold) */}
            <line
              x1="110"
              y1="110"
              x2="110"
              y2="34"
              stroke="#D99B16"
              strokeWidth="4.5"
              strokeLinecap="round"
              transform={`rotate(${minuteAngle} 110 110)`}
            />

            <circle cx="110" cy="110" r="6" fill="#142921" />
          </svg>
        </div>

        {/* Controls */}
        <div className="space-y-4">
          <div className="rounded-xl bg-white border border-[#DCE6E0] p-4 text-center">
            <div className="font-display font-bold text-4xl tracking-tight text-[#142921] tabular-nums">
              {formattedHour}:{formattedMinute}
            </div>
            <p className="text-sm font-medium text-[#0F6B4A] mt-1">{spokenTime}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <div className="text-sm sm:text-xs font-semibold text-[#0F6B4A]">Atur Jam (Pendek)</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHour((h) => (h === 1 ? 12 : h - 1))}
                  className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
                  aria-label="Kurangi jam"
                >
                  <Minus className="w-4 h-4 text-[#142921]" />
                </button>
                <button
                  type="button"
                  onClick={() => setHour((h) => (h === 12 ? 1 : h + 1))}
                  className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
                  aria-label="Tambah jam"
                >
                  <Plus className="w-4 h-4 text-[#142921]" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-sm sm:text-xs font-semibold text-[#8F5E04]">Atur Menit (Panjang)</div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => changeMinute(-5)}
                  className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
                  aria-label="Kurangi 5 menit"
                >
                  <Minus className="w-4 h-4 text-[#142921]" />
                </button>
                <button
                  type="button"
                  onClick={() => changeMinute(5)}
                  className="flex-1 min-h-[44px] rounded-xl bg-white border border-[#DCE6E0] hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
                  aria-label="Tambah 5 menit"
                >
                  <Plus className="w-4 h-4 text-[#142921]" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: '06.00 Pagi', h: 6, m: 0 },
              { label: '07.30 Sekolah', h: 7, m: 30 },
              { label: '12.15 Zuhur', h: 12, m: 15 },
              { label: '03.30 Asar', h: 3, m: 30 },
            ].map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => {
                  setHour(preset.h);
                  setMinute(preset.m);
                }}
                className="min-h-[40px] px-3 rounded-lg bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] text-sm sm:text-xs font-medium text-[#142921] cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
 * 2. Place Value Blocks Lab (Ratusan, Puluhan, Satuan)
 * -------------------------------------------------------- */
function PlaceValueLab() {
  const [hundreds, setHundreds] = useState(2);
  const [tens, setTens] = useState(4);
  const [ones, setOnes] = useState(3);
  const total = hundreds * 100 + tens * 10 + ones;

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
            Susun Balok Nilai Tempat
          </h4>
          <p className="text-base sm:text-sm text-[#4D665C]">
            Tambah atau kurangi balok untuk membentuk bilangan 3 angka.
          </p>
        </div>
        <div className="font-display font-bold text-3xl text-[#0F6B4A] tabular-nums">
          {total}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Ratusan */}
        <div className="rounded-xl bg-white border border-[#DCE6E0] p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="text-sm sm:text-xs font-semibold text-[#8F5E04]">Ratusan ({hundreds * 100})</div>
            <div className="flex flex-wrap gap-1.5 mt-3 min-h-[48px]">
              {Array.from({ length: hundreds }).map((_, i) => (
                <span key={i} className="w-8 h-8 rounded bg-[#F4C145] border border-[#D99B16] inline-block" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EBF0ED]">
            <button
              type="button"
              onClick={() => setHundreds((v) => Math.max(0, v - 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
              aria-label="Kurangi ratusan"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-display font-bold text-xl tabular-nums">{hundreds}</span>
            <button
              type="button"
              onClick={() => setHundreds((v) => Math.min(9, v + 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
              aria-label="Tambah ratusan"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Puluhan */}
        <div className="rounded-xl bg-white border border-[#DCE6E0] p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="text-sm sm:text-xs font-semibold text-[#0F6B4A]">Puluhan ({tens * 10})</div>
            <div className="flex flex-wrap gap-1.5 mt-3 min-h-[48px]">
              {Array.from({ length: tens }).map((_, i) => (
                <span key={i} className="w-2.5 h-8 rounded-sm bg-[#0F6B4A] inline-block" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EBF0ED]">
            <button
              type="button"
              onClick={() => setTens((v) => Math.max(0, v - 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
              aria-label="Kurangi puluhan"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-display font-bold text-xl tabular-nums">{tens}</span>
            <button
              type="button"
              onClick={() => setTens((v) => Math.min(9, v + 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
              aria-label="Tambah puluhan"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Satuan */}
        <div className="rounded-xl bg-white border border-[#DCE6E0] p-4 flex flex-col justify-between gap-3">
          <div>
            <div className="text-sm sm:text-xs font-semibold text-[#1D5E8F]">Satuan ({ones})</div>
            <div className="flex flex-wrap gap-1.5 mt-3 min-h-[48px] items-start">
              {Array.from({ length: ones }).map((_, i) => (
                <span key={i} className="w-3.5 h-3.5 rounded-sm bg-[#1D5E8F] inline-block" />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#EBF0ED]">
            <button
              type="button"
              onClick={() => setOnes((v) => Math.max(0, v - 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#EAF2F8] flex items-center justify-center cursor-pointer"
              aria-label="Kurangi satuan"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-display font-bold text-xl tabular-nums">{ones}</span>
            <button
              type="button"
              onClick={() => setOnes((v) => Math.min(9, v + 1))}
              className="w-10 h-10 rounded-lg bg-[#F6F9F7] hover:bg-[#EAF2F8] flex items-center justify-center cursor-pointer"
              aria-label="Tambah satuan"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <p className="text-sm text-[#142921] text-center font-medium tabular-nums">
        {hundreds * 100} + {tens * 10} + {ones} = <span className="font-bold text-[#0F6B4A]">{total}</span>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 3. Multiplication Visual Groups Lab
 * -------------------------------------------------------- */
function MultiplicationLab() {
  const [groups, setGroups] = useState(3);
  const [perGroup, setPerGroup] = useState(4);
  const product = groups * perGroup;

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
            Visual Perkalian Kelompok
          </h4>
          <p className="text-base sm:text-sm text-[#4D665C]">
            Lihat bagaimana perkalian adalah penjumlahan yang berulang.
          </p>
        </div>
        <div className="font-display font-bold text-2xl sm:text-3xl text-[#0F6B4A] tabular-nums">
          {groups} × {perGroup} = {product}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center justify-between rounded-xl bg-white border border-[#DCE6E0] px-3 py-2">
          <button
            type="button"
            onClick={() => setGroups((g) => Math.max(1, g - 1))}
            className="w-9 h-9 rounded-lg hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
            aria-label="Kurangi kelompok"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold tabular-nums">{groups} kelompok</span>
          <button
            type="button"
            onClick={() => setGroups((g) => Math.min(5, g + 1))}
            className="w-9 h-9 rounded-lg hover:bg-[#E6F2EC] flex items-center justify-center cursor-pointer"
            aria-label="Tambah kelompok"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between rounded-xl bg-white border border-[#DCE6E0] px-3 py-2">
          <button
            type="button"
            onClick={() => setPerGroup((p) => Math.max(1, p - 1))}
            className="w-9 h-9 rounded-lg hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
            aria-label="Kurangi isi tiap kelompok"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="text-sm font-semibold tabular-nums">isi {perGroup}</span>
          <button
            type="button"
            onClick={() => setPerGroup((p) => Math.min(6, p + 1))}
            className="w-9 h-9 rounded-lg hover:bg-[#FCF4DF] flex items-center justify-center cursor-pointer"
            aria-label="Tambah isi tiap kelompok"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center py-2">
        {Array.from({ length: groups }).map((_, gi) => (
          <div
            key={gi}
            className="rounded-xl bg-white border border-[#DCE6E0] px-3 py-3 flex flex-wrap gap-2 justify-center items-center min-w-[92px]"
          >
            {Array.from({ length: perGroup }).map((__, pi) => (
              <span
                key={pi}
                className="w-5 h-5 rounded-full bg-[#D99B16] inline-block"
                aria-hidden="true"
              />
            ))}
          </div>
        ))}
      </div>

      <p className="text-sm font-medium text-[#142921] text-center tabular-nums">
        {Array.from({ length: groups }).map(() => perGroup).join(' + ')} ={' '}
        <span className="font-bold text-[#0F6B4A]">{product}</span>
      </p>
    </div>
  );
}

/* ----------------------------------------------------------
 * 4. Wudu Steps Interactive Tracker (Al-Islam)
 * -------------------------------------------------------- */
const WUDU_STEPS = [
  { step: 1, title: 'Niat & Basmalah', detail: 'Membaca “Bismillahirrahmanirrahim” dan membasuh kedua telapak tangan 3×.' },
  { step: 2, title: 'Berkumur', detail: 'Berkumur membersihkan sisa makanan di mulut sebanyak 3×.' },
  { step: 3, title: 'Membasuh Hidung', detail: 'Menghirup sedikit air ke hidung lalu mengeluarkannya 3×.' },
  { step: 4, title: 'Membasuh Muka', detail: 'Dari batas rambut dahi sampai dagu, dan telinga ke telinga 3×.' },
  { step: 5, title: 'Membasuh Kedua Tangan', detail: 'Dari ujung jari sampai siku, dahulukan tangan kanan lalu kiri 3×.' },
  { step: 6, title: 'Mengusap Kepala & Telinga', detail: 'Usap sebagian/seluruh kepala dan telinga dengan air bersih.' },
  { step: 7, title: 'Membasuh Kedua Kaki', detail: 'Dari ujung jari sampai mata kaki, dahulukan kaki kanan lalu kiri 3×.' },
  { step: 8, title: 'Berdoa Sesudah Wudu', detail: 'Menghadap kiblat dan membaca dua kalimat syahadat.' },
];

function WuduStepsLab() {
  const [doneSteps, setDoneSteps] = useState<number[]>([]);

  const toggle = (s: number) => {
    setDoneSteps((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
            Urutan Wudu Interaktif
          </h4>
          <p className="text-base sm:text-sm text-[#4D665C]">Ketuk setiap langkah setelah kamu mempraktikkannya.</p>
        </div>
        <button
          type="button"
          onClick={() => setDoneSteps([])}
          className="min-h-[42px] px-3 rounded-lg bg-white border border-[#DCE6E0] text-sm sm:text-xs font-medium text-[#4D665C] hover:text-[#142921] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Ulang</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {WUDU_STEPS.map((item) => {
          const checked = doneSteps.includes(item.step);
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => toggle(item.step)}
              className={`text-left rounded-xl p-3.5 border transition-colors min-h-[68px] flex items-start gap-3 cursor-pointer ${
                checked
                  ? 'bg-[#E6F2EC] border-[#0F6B4A]'
                  : 'bg-white border-[#DCE6E0] hover:border-[#0F6B4A]/50'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-sm sm:text-xs font-bold tabular-nums mt-0.5 ${
                  checked ? 'bg-[#0F6B4A] text-white' : 'bg-[#F0F4F2] text-[#142921]'
                }`}
              >
                {checked ? <Check className="w-4 h-4" /> : item.step}
              </span>
              <div>
                <div className="font-semibold text-base sm:text-sm text-[#142921]">{item.title}</div>
                <p className="text-sm sm:text-xs text-[#4D665C] mt-0.5 leading-relaxed">{item.detail}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div className="text-sm sm:text-xs font-medium text-[#0F6B4A] tabular-nums">
        Tercentang: {doneSteps.length} dari {WUDU_STEPS.length} langkah
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
 * 5. Lambang Muhammadiyah Explorer Lab
 * -------------------------------------------------------- */
const LAMBANG_PARTS = [
  {
    id: 'matahari',
    label: '12 Sinar Matahari',
    description:
      'Matahari melambangkan sumber energi dan cahaya Islam. Dua belas sinar berarti semangat dakwah sepanjang masa seperti kaum Hawariyyun.',
  },
  {
    id: 'syahadat',
    label: 'Dua Kalimat Syahadat',
    description:
      'Di tengah tertulis syahadat tauhid dan rasul: bersaksi tiada Tuhan selain Allah dan Nabi Muhammad utusan Allah.',
  },
  {
    id: 'tulisan',
    label: 'Tulisan Muhammadiyah',
    description:
      'Menunjukkan identitas organisasi pengikut Nabi Muhammad saw. yang mengajak pada kebaikan.',
  },
  {
    id: 'padikapas',
    label: 'Padi dan Kapas',
    description:
      'Melambangkan kemakmuran, keadilan, sandang, dan pangan bagi seluruh masyarakat Indonesia.',
  },
  {
    id: 'hijau',
    label: 'Warna Dasar Hijau',
    description:
      'Melambangkan kedamaian, kesuburan, dan kesejahteraan yang dibawa oleh ajaran Islam.',
  },
];

function LambangMuhammadiyahLab() {
  const [selectedId, setSelectedId] = useState(LAMBANG_PARTS[0].id);
  const current = LAMBANG_PARTS.find((p) => p.id === selectedId) ?? LAMBANG_PARTS[0];

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6 space-y-5">
      <div>
        <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
          Penjelajah Lambang Muhammadiyah
        </h4>
        <p className="text-base sm:text-sm text-[#4D665C]">
          Pilih bagian lambang untuk mengetahui maknanya.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="flex justify-center">
          <svg viewBox="0 0 220 220" className="w-48 h-48 sm:w-56 sm:h-56" role="img" aria-label="Ilustrasi Lambang Muhammadiyah">
            <circle
              cx="110"
              cy="110"
              r="102"
              fill="#0F6B4A"
              stroke={selectedId === 'hijau' ? '#F4C145' : '#0B5238'}
              strokeWidth={selectedId === 'hijau' ? '6' : '3'}
            />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = 110 + Math.cos(angle) * 44;
              const y1 = 110 + Math.sin(angle) * 44;
              const x2 = 110 + Math.cos(angle) * 82;
              const y2 = 110 + Math.sin(angle) * 82;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={selectedId === 'matahari' ? '#FFE27A' : '#FFFFFF'}
                  strokeWidth={selectedId === 'matahari' ? '7' : '5'}
                  strokeLinecap="round"
                />
              );
            })}
            <circle
              cx="110"
              cy="110"
              r="38"
              fill={selectedId === 'syahadat' || selectedId === 'tulisan' ? '#FCF4DF' : '#FFFFFF'}
            />
            <text
              x="110"
              y="108"
              textAnchor="middle"
              fill="#0F6B4A"
              className="font-arabic font-bold text-[16px]"
            >
              مُحَمَّدِيَّة
            </text>
            <text
              x="110"
              y="128"
              textAnchor="middle"
              fill="#4D665C"
              className="font-display font-semibold text-[10px]"
            >
              1912 · 1330 H
            </text>
          </svg>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {LAMBANG_PARTS.map((part) => (
              <button
                key={part.id}
                type="button"
                onClick={() => setSelectedId(part.id)}
                className={`min-h-[42px] px-3.5 rounded-xl text-sm sm:text-xs font-semibold border transition-colors cursor-pointer ${
                  selectedId === part.id
                    ? 'bg-[#0F6B4A] text-white border-[#0F6B4A]'
                    : 'bg-white text-[#142921] border-[#DCE6E0] hover:border-[#0F6B4A]'
                }`}
              >
                {part.label}
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-white border border-[#DCE6E0] p-4">
            <h5 className="font-display font-semibold text-lg sm:text-base text-[#0F6B4A]">
              {current.label}
            </h5>
            <p className="text-base sm:text-sm text-[#142921] mt-1.5 leading-relaxed">{current.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
 * 6. Pancasila Symbols Interactive Cards
 * -------------------------------------------------------- */
const SILA_LIST = [
  { num: 1, symbol: 'Bintang Emas', bunyi: 'Ketuhanan Yang Maha Esa', contoh: 'Rajin salat lima waktu dan berdoa sebelum belajar.' },
  { num: 2, symbol: 'Rantai Emas', bunyi: 'Kemanusiaan yang Adil dan Beradab', contoh: 'Menolong teman yang jatuh dan bersikap sopan.' },
  { num: 3, symbol: 'Pohon Beringin', bunyi: 'Persatuan Indonesia', contoh: 'Rukun saat bermain dan kompak saat piket kelas.' },
  { num: 4, symbol: 'Kepala Banteng', bunyi: 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan', contoh: 'Berdiskusi memilih ketua kelas dengan tertib.' },
  { num: 5, symbol: 'Padi dan Kapas', bunyi: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia', contoh: 'Berbagi makanan dengan adil dan hidup hemat.' },
];

function PancasilaSymbolsLab() {
  const [activeNum, setActiveNum] = useState(1);
  const active = SILA_LIST.find((s) => s.num === activeNum) ?? SILA_LIST[0];

  return (
    <div className="rounded-2xl bg-[#F6F9F7] border border-[#DCE6E0] p-5 sm:p-6 space-y-4">
      <div>
        <h4 className="font-display font-semibold text-xl sm:text-lg text-[#142921]">
          Kartu Sila Pancasila
        </h4>
        <p className="text-base sm:text-sm text-[#4D665C]">Ketuk nomor sila untuk melihat simbol dan contoh sikapnya.</p>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {SILA_LIST.map((s) => (
          <button
            key={s.num}
            type="button"
            onClick={() => setActiveNum(s.num)}
            className={`min-h-[48px] rounded-xl font-display font-bold text-lg sm:text-base border transition-colors cursor-pointer tabular-nums ${
              activeNum === s.num
                ? 'bg-[#B9382C] text-white border-[#B9382C]'
                : 'bg-white text-[#142921] border-[#DCE6E0] hover:border-[#B9382C]'
            }`}
          >
            {s.num}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white border border-[#DCE6E0] p-4 space-y-2">
        <div className="flex items-center gap-2 text-sm sm:text-xs font-semibold text-[#9B2C22]">
          <Star className="w-3.5 h-3.5 fill-current" />
          <span>Sila ke-{active.num} · Simbol: {active.symbol}</span>
        </div>
        <h5 className="font-display font-bold text-lg text-[#142921] leading-snug">
          {active.bunyi}
        </h5>
        <p className="text-base sm:text-sm text-[#4D665C] pt-1">
          Contoh di rumah & sekolah: <strong className="text-[#142921] font-medium">{active.contoh}</strong>
        </p>
      </div>
    </div>
  );
}

/* ----------------------------------------------------------
 * 7. Interactive Multiplication Table 1–5 (for Hafalan View)
 * -------------------------------------------------------- */
export function MultiplicationTableLab() {
  const [selectedTable, setSelectedTable] = useState(2);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setSelectedTable(n)}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold border transition-colors cursor-pointer tabular-nums ${
              selectedTable === n
                ? 'bg-[#0F6B4A] text-white border-[#0F6B4A]'
                : 'bg-white text-[#142921] border-[#DCE6E0] hover:border-[#0F6B4A]'
            }`}
          >
            Perkalian {n}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {Array.from({ length: 10 }).map((_, i) => {
          const factor = i + 1;
          const result = selectedTable * factor;
          return (
            <button
              key={factor}
              type="button"
              onClick={() => speakText(`${selectedTable} kali ${factor} sama dengan ${result}`, 'id-ID')}
              className="rounded-xl bg-white border border-[#DCE6E0] hover:border-[#0F6B4A] hover:bg-[#E6F2EC]/50 p-3 text-center transition-colors cursor-pointer min-h-[60px] tabular-nums"
            >
              <div className="text-sm sm:text-xs text-[#4D665C]">
                {selectedTable} × {factor}
              </div>
              <div className="font-display font-bold text-2xl sm:text-xl text-[#0F6B4A] mt-0.5">{result}</div>
            </button>
          );
        })}
      </div>
      <p className="text-sm sm:text-xs text-[#4D665C]">
        Ketuk kotak mana saja untuk mendengarkan bacaan perkaliannya.
      </p>
    </div>
  );
}

export function MiniLabRenderer({ type }: { type: MiniLabType }) {
  switch (type) {
    case 'clock':
      return <MathClockLab />;
    case 'place_value':
      return <PlaceValueLab />;
    case 'multiplication':
      return <MultiplicationLab />;
    case 'wudu_steps':
      return <WuduStepsLab />;
    case 'lambang_mu':
      return <LambangMuhammadiyahLab />;
    case 'pancasila_symbols':
      return <PancasilaSymbolsLab />;
  }
}
