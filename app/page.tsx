'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

type FormData = {
  name: string;
  attending: 'yes' | 'no' | '';
  guest_count: number | null;
  car_plate: string;
  message: string;
};

type Direction = 'up' | 'down';

const GUEST_OPTIONS = [
  { value: 1, letter: 'A', label: 'Saya sorang je', sub: '1 orang' },
  { value: 2, letter: 'B', label: 'Berdua', sub: '2 orang' },
  { value: 3, letter: 'C', label: '3 orang', sub: 'Ramai sikit' },
  { value: 4, letter: 'D', label: '4 orang', sub: 'Rombongan dah ni' },
  { value: 5, letter: 'E', label: '5 orang', sub: 'Sekeluarga' },
];

export default function RsvpPage() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<Direction>('up');
  const [stepKey, setStepKey] = useState(0);
  const [data, setData] = useState<FormData>({
    name: '',
    attending: '',
    guest_count: null,
    car_plate: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  // Steps: 0=name, 1=attending, 2=guest_count, 3=car_plate, 4=message
  // If not attending, skip 2 and 3
  const totalSteps = data.attending === 'no' ? 3 : 5;
  const progressStep = data.attending === 'no' && step >= 2 ? step - 1 : step;
  const progress = Math.min((progressStep / (totalSteps - 1)) * 100, 100);

  function navigate(toStep: number, dir: Direction) {
    setDirection(dir);
    setStep(toStep);
    setStepKey(k => k + 1);
  }

  function goNext() {
    if (step === 0 && !data.name.trim()) return;
    if (step === 4 || (step === 2 && data.attending === 'no')) {
      handleSubmit();
      return;
    }
    const next = step === 1 && data.attending === 'no' ? 4 : step + 1;
    navigate(next, 'up');
  }

  function goBack() {
    if (step === 0) return;
    const prev = step === 4 && data.attending === 'no' ? 1 : step - 1;
    navigate(prev, 'down');
  }

  async function handleSubmit() {
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: data.name,
          attending: data.attending,
          guest_count: data.guest_count,
          car_plate: data.car_plate,
          message: data.message,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Something went wrong.');
        setSubmitting(false);
      } else {
        setSubmitted(true);
      }
    } catch {
      setError('Network error. Cuba lagi.');
      setSubmitting(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 480);
    return () => clearTimeout(timer);
  }, [step, stepKey]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        if (step === 4) return;
        if (step === 0 && data.name.trim()) goNext();
        if (step === 3) goNext();
      }
    },
    [step, data.name]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // ─── LANDING PAGE ─────────────────────────────────────────────────────────
  if (!started) {
    return (
      <div className="min-h-screen bg-[#f8f2e4] flex items-center justify-center p-6">
        {/* Decorative corner borders */}
        <div className="fixed top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#a07830] opacity-60 rounded-tl" />
        <div className="fixed top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#a07830] opacity-60 rounded-tr" />
        <div className="fixed bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#a07830] opacity-60 rounded-bl" />
        <div className="fixed bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#a07830] opacity-60 rounded-br" />

        <div className="text-center max-w-lg w-full animate-slide-up">
          {/* Lanterns */}
          <div className="flex justify-center items-center gap-8 mb-6 text-3xl">
            <span>🪔</span>
            <div className="flex flex-col items-center">
              <div className="w-px h-6 bg-[#a07830] opacity-50" />
              <span className="text-4xl">🕌</span>
            </div>
            <span>🪔</span>
          </div>

          <p className="text-[#a07830] text-xs font-semibold tracking-[0.25em] uppercase mb-1">
            Faiz & Umi Menjemput
          </p>
          <p className="text-[#7a5a20] text-xs tracking-[0.15em] uppercase mb-5">
            Keluarga & Rakan-Rakan Ke
          </p>

          <div className="w-24 h-px bg-[#c9a055] mx-auto mb-5 opacity-60" />

          <h1 className="text-4xl md:text-5xl font-bold text-[#3d2400] leading-tight mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Majlis Doa Selamat
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold text-[#7a5a20] mb-6" style={{ fontFamily: 'Georgia, serif' }}>
            &amp; Jamuan Raya
          </h2>

          <div className="w-24 h-px bg-[#c9a055] mx-auto mb-7 opacity-60" />

          {/* Event details card */}
          <div className="bg-white/70 border border-[#d4b06a] rounded-2xl px-6 py-5 mb-7 text-left space-y-3 shadow-sm">
            <div className="flex items-start gap-3">
              <span className="text-lg mt-0.5">📅</span>
              <div>
                <p className="text-[#3d2400] font-semibold">18 April 2026</p>
                <p className="text-[#7a5a20] text-sm">Sabtu · 11 Pagi – 4 Petang</p>
              </div>
            </div>
            <div className="h-px bg-[#e8d4a8]" />
            <div className="flex items-start gap-3">
              <span className="text-lg mt-0.5">📍</span>
              <div>
                <p className="text-[#3d2400] font-semibold">B-28-12 Zenopy Residences</p>
              </div>
            </div>
          </div>

          <p className="text-[#8a6830] text-sm italic mb-7">
            Semoga majlis ini diberkati Allah S.W.T. 🤲
          </p>

          <p className="text-[#9a7840] text-sm mb-6">
            Tolong confirm kehadiran anda supaya kami<br />
            boleh bersedia dengan sebaik-baiknya. 🙏
          </p>

          <button
            onClick={() => setStarted(true)}
            className="bg-[#7a5a20] hover:bg-[#5c3d0a] active:scale-95 text-[#f8f2e4] font-bold px-10 py-4 rounded-xl transition-all text-base tracking-wide shadow-md shadow-[#7a5a20]/20"
          >
            Isi Borang RSVP →
          </button>

          <p className="text-[#c4a46a] text-xs mt-8 italic">
            Selamat Hari Raya Aidilfitri · Maaf Zahir &amp; Batin
          </p>
        </div>
      </div>
    );
  }

  // ─── SUBMITTED ────────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-[#f8f2e4] flex items-center justify-center p-6">
        <div className="fixed top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#a07830] opacity-60 rounded-tl" />
        <div className="fixed top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#a07830] opacity-60 rounded-tr" />
        <div className="fixed bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#a07830] opacity-60 rounded-bl" />
        <div className="fixed bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#a07830] opacity-60 rounded-br" />

        <div className="text-center max-w-md animate-slide-up">
          <div className="text-5xl mb-5">🤲</div>
          <h2 className="text-3xl font-bold text-[#3d2400] mb-2" style={{ fontFamily: 'Georgia, serif' }}>
            Terima kasih, {data.name.split(' ')[0]}!
          </h2>
          {data.attending === 'yes' ? (
            <>
              <p className="text-[#7a5a20] text-lg mb-2">Alhamdulillah, kami gembira anda dapat hadir! 😊</p>
              <p className="text-[#9a7840] text-sm mb-6">Jumpa kita di majlis nanti, insya-Allah.</p>
            </>
          ) : (
            <>
              <p className="text-[#7a5a20] text-lg mb-2">Tidak mengapa, lain kali kita jumpa! 😊</p>
              <p className="text-[#9a7840] text-sm mb-6">Doa kami untuk anda sekeluarga.</p>
            </>
          )}

          <div className="w-24 h-px bg-[#c9a055] mx-auto mb-6 opacity-60" />

          <p className="text-[#7a5a20] font-semibold text-lg" style={{ fontFamily: 'Georgia, serif' }}>
            Selamat Hari Raya Aidilfitri
          </p>
          <p className="text-[#a07830] text-sm mt-1 italic">Maaf Zahir &amp; Batin</p>
          <p className="text-[#9a7840] text-sm mt-3 italic">
            Semoga majlis ini diberkati Allah S.W.T. 🤲
          </p>
        </div>
      </div>
    );
  }

  // ─── FORM STEPS ───────────────────────────────────────────────────────────
  const animClass = direction === 'up' ? 'animate-slide-up' : 'animate-slide-down';

  return (
    <div className="min-h-screen bg-[#f8f2e4] flex flex-col select-none">
      {/* Decorative corners */}
      <div className="fixed top-4 left-4 w-10 h-10 border-t-2 border-l-2 border-[#a07830] opacity-40 rounded-tl pointer-events-none" />
      <div className="fixed top-4 right-4 w-10 h-10 border-t-2 border-r-2 border-[#a07830] opacity-40 rounded-tr pointer-events-none" />
      <div className="fixed bottom-4 left-4 w-10 h-10 border-b-2 border-l-2 border-[#a07830] opacity-40 rounded-bl pointer-events-none" />
      <div className="fixed bottom-4 right-4 w-10 h-10 border-b-2 border-r-2 border-[#a07830] opacity-40 rounded-br pointer-events-none" />

      {/* Progress bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-[#e8d4a8] z-10">
        <div
          className="h-full bg-[#a07830] transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div key={stepKey} className={`w-full max-w-xl ${animClass}`}>

          {/* Step 0: Name */}
          {step === 0 && (
            <div>
              <p className="text-[#a07830] text-sm font-semibold mb-2 flex items-center gap-2 tracking-widest">
                <span>01</span>
                <span className="text-[#c9a055]">→</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d2400] mb-8 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Assalamualaikum! 👋<br />
                <span className="text-[#7a5a20]">Siapa nama anda?</span>
              </h2>
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="text"
                value={data.name}
                onChange={e => setData(d => ({ ...d, name: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && data.name.trim() && goNext()}
                placeholder="Nama penuh..."
                className="w-full bg-transparent border-b-2 border-[#c9a055] focus:border-[#7a5a20] text-[#3d2400] text-2xl py-3 outline-none placeholder:text-[#c4a46a] transition-colors caret-[#a07830]"
              />
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={goNext}
                  disabled={!data.name.trim()}
                  className="bg-[#7a5a20] hover:bg-[#5c3d0a] disabled:opacity-30 disabled:cursor-not-allowed text-[#f8f2e4] font-bold px-7 py-3 rounded-lg transition-all text-base"
                >
                  OK &nbsp;✓
                </button>
                <span className="text-[#c4a46a] text-sm">atau tekan <kbd className="bg-[#e8d4a8] text-[#7a5a20] px-2 py-0.5 rounded text-xs">Enter ↵</kbd></span>
              </div>
            </div>
          )}

          {/* Step 1: Attending */}
          {step === 1 && (
            <div>
              <p className="text-[#a07830] text-sm font-semibold mb-2 flex items-center gap-2 tracking-widest">
                <span>02</span>
                <span className="text-[#c9a055]">→</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d2400] mb-2 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Waalaikumsalam, <span className="text-[#7a5a20]">{data.name.split(' ')[0]}</span>! 🤲
              </h2>
              <p className="text-[#7a5a20] text-xl mb-8">Insya-Allah boleh hadir ke majlis?</p>
              <div className="flex flex-col gap-3">
                {[
                  { value: 'yes', letter: 'Y', label: 'Insya-Allah hadir! 🤲', sub: 'Confirm datang' },
                  { value: 'no', letter: 'N', label: 'Mohon maaf, tak dapat hadir 😢', sub: 'Tidak hadir' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setData(d => ({ ...d, attending: opt.value as 'yes' | 'no' }));
                      const next = opt.value === 'no' ? 4 : 2;
                      setTimeout(() => navigate(next, 'up'), 150);
                    }}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all group ${
                      data.attending === opt.value
                        ? 'border-[#a07830] bg-[#a07830]/10'
                        : 'border-[#d4b06a] hover:border-[#a07830] bg-white/40'
                    }`}
                  >
                    <span className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0 border ${
                      data.attending === opt.value
                        ? 'bg-[#a07830] border-[#a07830] text-[#f8f2e4]'
                        : 'border-[#c9a055] text-[#a07830] group-hover:border-[#a07830]'
                    }`}>
                      {opt.letter}
                    </span>
                    <div>
                      <p className="text-[#3d2400] font-semibold">{opt.label}</p>
                      <p className="text-[#9a7840] text-sm">{opt.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Guest count */}
          {step === 2 && (
            <div>
              <p className="text-[#a07830] text-sm font-semibold mb-2 flex items-center gap-2 tracking-widest">
                <span>03</span>
                <span className="text-[#c9a055]">→</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d2400] mb-2 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Alhamdulillah! 🙌
              </h2>
              <p className="text-[#7a5a20] text-xl mb-8">Berapa orang hadir sekali?</p>
              <div className="flex flex-col gap-3">
                {GUEST_OPTIONS.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => {
                      setData(d => ({ ...d, guest_count: opt.value }));
                      setTimeout(() => navigate(3, 'up'), 150);
                    }}
                    className={`flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all group ${
                      data.guest_count === opt.value
                        ? 'border-[#a07830] bg-[#a07830]/10'
                        : 'border-[#d4b06a] hover:border-[#a07830] bg-white/40'
                    }`}
                  >
                    <span className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold shrink-0 border ${
                      data.guest_count === opt.value
                        ? 'bg-[#a07830] border-[#a07830] text-[#f8f2e4]'
                        : 'border-[#c9a055] text-[#a07830] group-hover:border-[#a07830]'
                    }`}>
                      {opt.letter}
                    </span>
                    <div>
                      <p className="text-[#3d2400] font-semibold">{opt.label}</p>
                      <p className="text-[#9a7840] text-sm">{opt.sub}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Car plate */}
          {step === 3 && (
            <div>
              <p className="text-[#a07830] text-sm font-semibold mb-2 flex items-center gap-2 tracking-widest">
                <span>04</span>
                <span className="text-[#c9a055]">→</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d2400] mb-2 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Nombor plate kenderaan? 🚗
              </h2>
              <p className="text-[#9a7840] text-base mb-8">
                Untuk urusan parking. Boleh skip kalau tak drive.
              </p>
              <input
                ref={inputRef as React.RefObject<HTMLInputElement>}
                type="text"
                value={data.car_plate}
                onChange={e => setData(d => ({ ...d, car_plate: e.target.value.toUpperCase() }))}
                onKeyDown={e => e.key === 'Enter' && goNext()}
                placeholder="Contoh: WXY 1234"
                maxLength={10}
                className="w-full bg-transparent border-b-2 border-[#c9a055] focus:border-[#7a5a20] text-[#3d2400] text-2xl py-3 outline-none placeholder:text-[#c4a46a] transition-colors caret-[#a07830] uppercase tracking-widest"
              />
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={goNext}
                  className="bg-[#7a5a20] hover:bg-[#5c3d0a] text-[#f8f2e4] font-bold px-7 py-3 rounded-lg transition-all text-base"
                >
                  OK &nbsp;✓
                </button>
                <span className="text-[#c4a46a] text-sm">atau tekan <kbd className="bg-[#e8d4a8] text-[#7a5a20] px-2 py-0.5 rounded text-xs">Enter ↵</kbd></span>
              </div>
            </div>
          )}

          {/* Step 4: Message */}
          {step === 4 && (
            <div>
              <p className="text-[#a07830] text-sm font-semibold mb-2 flex items-center gap-2 tracking-widest">
                <span>{data.attending === 'no' ? '03' : '05'}</span>
                <span className="text-[#c9a055]">→</span>
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#3d2400] mb-2 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                Ada ucapan atau doa? 💬
              </h2>
              <p className="text-[#9a7840] text-base mb-8">
                Tinggalkan ucapan untuk tuan rumah. <span className="text-[#c4a46a]">(optional)</span>
              </p>
              <textarea
                ref={inputRef as React.RefObject<HTMLTextAreaElement>}
                value={data.message}
                onChange={e => setData(d => ({ ...d, message: e.target.value }))}
                rows={3}
                placeholder="Selamat Hari Raya! Semoga majlis diberkati..."
                className="w-full bg-transparent border-b-2 border-[#c9a055] focus:border-[#7a5a20] text-[#3d2400] text-xl py-3 outline-none placeholder:text-[#c4a46a] transition-colors caret-[#a07830] resize-none"
              />
              {error && (
                <p className="text-red-500 text-sm mt-3">⚠️ {error}</p>
              )}
              <div className="mt-8">
                <button
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="bg-[#7a5a20] hover:bg-[#5c3d0a] disabled:opacity-60 text-[#f8f2e4] font-bold px-8 py-4 rounded-lg transition-all text-base flex items-center gap-2"
                >
                  {submitting ? (
                    <>Menghantar...</>
                  ) : (
                    <>Hantar RSVP 🤲</>
                  )}
                </button>
                <p className="text-[#c4a46a] text-xs mt-3">Shift + Enter untuk baris baru</p>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-6 right-6 flex gap-2">
        <button
          onClick={goBack}
          disabled={step === 0}
          className="w-10 h-10 rounded-lg bg-[#e8d4a8] hover:bg-[#d4b06a] disabled:opacity-20 text-[#7a5a20] flex items-center justify-center transition-all"
          title="Balik"
        >
          ▲
        </button>
        {(step === 0 || step === 3) && (
          <button
            onClick={goNext}
            disabled={step === 0 && !data.name.trim()}
            className="w-10 h-10 rounded-lg bg-[#e8d4a8] hover:bg-[#d4b06a] disabled:opacity-20 text-[#7a5a20] flex items-center justify-center transition-all"
            title="Seterusnya"
          >
            ▼
          </button>
        )}
      </div>

      {/* Watermark */}
      <div className="fixed bottom-6 left-6 text-[#c4a46a] text-xs italic">
        Majlis Doa Selamat 🤲
      </div>
    </div>
  );
}
