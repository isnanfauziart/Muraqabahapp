'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

// ─── TYPES ────────────────────────────────────────────────────────────────────

interface CheckItemProps {
  label: string;
  checked: boolean;
  showRipple: boolean;
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const TYPEWRITER_TEXT = 'Hari ini rasanya berat sekali... aku merasa belum cukup baik.';

const AMAL_ITEMS = ['Sholat Subuh', 'Tilawah Pagi', 'Sedekah', 'Dzikir Sore'];

const MANIFESTO_QUOTE =
  'Barangsiapa yang hari ini lebih baik dari hari kemarin, maka ia adalah orang yang beruntung.';

const NAV_LINKS = ['Fitur', 'Tentang', 'Harga'];

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function CheckItem({ label, checked, showRipple }: CheckItemProps) {
  return (
    <div
      className={`
        relative flex items-center gap-4 rounded-2xl border px-4 py-3.5 overflow-hidden
        transition-all duration-500
        ${checked
          ? 'bg-sage/5 border-sage/20'
          : 'bg-white border-border/50'}
      `}
    >
      {/* Ripple */}
      <AnimatePresence>
        {showRipple && (
          <motion.div
            key="ripple"
            className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-sage/20 pointer-events-none"
            initial={{ scale: 0, opacity: 0.6 }}
            animate={{ scale: 5, opacity: 0 }}
            exit={{}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>

      {/* Circle */}
      <div
        className={`
          relative z-10 w-6 h-6 min-w-[24px] rounded-full border-2 flex items-center justify-center
          transition-all duration-500
          ${checked ? 'bg-sage border-sage' : 'border-border'}
        `}
      >
        <AnimatePresence>
          {checked && (
            <motion.svg
              key="check"
              width="12" height="12" viewBox="0 0 12 12" fill="none"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          )}
        </AnimatePresence>
      </div>

      {/* Label */}
      <span
        className={`
          relative z-10 text-sm font-medium transition-all duration-500
          ${checked ? 'text-muted line-through' : 'text-charcoal'}
        `}
      >
        {label}
      </span>
    </div>
  );
}

// ─── FEATURE CARD 1: TYPEWRITER ───────────────────────────────────────────────

function TypewriterCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [displayedText, setDisplayedText] = useState('');
  const [showAI, setShowAI] = useState(false);
  const [started, setStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runCycle = () => {
    setDisplayedText('');
    setShowAI(false);
    let i = 0;
    intervalRef.current = setInterval(() => {
      setDisplayedText(TYPEWRITER_TEXT.slice(0, i));
      i++;
      if (i > TYPEWRITER_TEXT.length) {
        clearInterval(intervalRef.current!);
        timeoutRef.current = setTimeout(() => {
          setShowAI(true);
          timeoutRef.current = setTimeout(runCycle, 5000);
        }, 900);
      }
    }, 52);
  };

  useEffect(() => {
    if (isInView && !started) {
      setStarted(true);
      runCycle();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  return (
    <div ref={ref} className="flex flex-col h-full">
      {/* Journal input mock */}
      <div className="bg-white rounded-2xl p-4 border border-border/40 mb-3 min-h-[72px]">
        <p className="text-sm text-charcoal leading-relaxed font-mono">
          {displayedText}
          <span className="inline-block w-[2px] h-[14px] bg-sage ml-0.5 align-middle animate-blink" />
        </p>
      </div>

      {/* AI Response */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: showAI ? 1 : 0, y: showAI ? 0 : 8 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="bg-sage/8 rounded-2xl p-4 border border-sage/15"
      >
        <p className="text-xs text-charcoal italic leading-relaxed mb-3">
          "Tidak apa-apa merasa berat. Allah mengetahui setiap usaha hamba-Nya..."
        </p>
        <div className="border-t border-sage/15 pt-3">
          <p
            dir="rtl"
            className="font-arabic text-lg text-gold text-right leading-relaxed mb-1"
            style={{ fontFamily: 'Amiri, serif' }}
          >
            لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا
          </p>
          <p className="text-[10px] uppercase tracking-widest text-sage font-semibold text-right">
            Al-Baqarah 2:286
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── FEATURE CARD 2: CHECKLIST ────────────────────────────────────────────────

function ChecklistCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.4 });
  const [checkedSet, setCheckedSet] = useState<Set<number>>(new Set());
  const [rippleSet, setRippleSet] = useState<Set<number>>(new Set());
  const [started, setStarted] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runCycle = () => {
    setCheckedSet(new Set());
    setRippleSet(new Set());
    let idx = 0;
    const tick = () => {
      if (idx >= AMAL_ITEMS.length) {
        timeoutRef.current = setTimeout(runCycle, 2500);
        return;
      }
      const current = idx;
      setCheckedSet(prev => new Set([...prev, current]));
      setRippleSet(prev => new Set([...prev, current]));
      setTimeout(() => {
        setRippleSet(prev => {
          const next = new Set(prev);
          next.delete(current);
          return next;
        });
      }, 700);
      idx++;
      timeoutRef.current = setTimeout(tick, 1400);
    };
    timeoutRef.current = setTimeout(tick, 400);
  };

  useEffect(() => {
    if (isInView && !started) {
      setStarted(true);
      runCycle();
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView]);

  return (
    <div ref={ref} className="flex flex-col gap-2.5 flex-1 justify-end">
      {AMAL_ITEMS.map((item, i) => (
        <CheckItem
          key={item}
          label={item}
          checked={checkedSet.has(i)}
          showRipple={rippleSet.has(i)}
        />
      ))}
    </div>
  );
}

// ─── FEATURE CARD 3: PULSE CHART ──────────────────────────────────────────────

function PulseCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [animating, setAnimating] = useState(false);
  const [showDots, setShowDots] = useState([false, false, false]);

  useEffect(() => {
    if (isInView && !animating) {
      setAnimating(true);
      setTimeout(() => setShowDots([true, false, false]), 1200);
      setTimeout(() => setShowDots([true, true, false]), 1700);
      setTimeout(() => setShowDots([true, true, true]), 2100);
    }
  }, [isInView, animating]);

  const LINE_PATH = 'M0,110 C40,100 80,70 120,75 C160,80 200,40 240,45 C280,50 310,25 320,15';
  const FILL_PATH = `${LINE_PATH} L320,140 L0,140 Z`;

  return (
    <div ref={ref} className="flex flex-col flex-1">
      {/* Stats */}
      <div className="flex gap-2 mb-4">
        {[
          { dot: 'bg-gold', label: '7 hari berturut' },
          { dot: 'bg-white/60', label: '↑ 12% lebih tenang' },
        ].map(s => (
          <div
            key={s.label}
            className="flex items-center gap-1.5 bg-white/12 border border-white/15 rounded-full px-3 py-1.5"
          >
            <div className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
            <span className="text-xs font-medium text-cream/90">{s.label}</span>
          </div>
        ))}
      </div>

      {/* SVG Chart */}
      <div className="flex-1 flex items-end min-h-[140px]">
        <svg viewBox="0 0 320 140" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(212,175,55,0.35)" />
              <stop offset="100%" stopColor="rgba(212,175,55,0)" />
            </linearGradient>
          </defs>

          {/* Fill */}
          <motion.path
            d={FILL_PATH}
            fill="url(#chartGradient)"
            initial={{ opacity: 0 }}
            animate={{ opacity: animating ? 0.8 : 0 }}
            transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
          />

          {/* Line */}
          <motion.path
            d={LINE_PATH}
            fill="none"
            stroke="#D4AF37"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: animating ? 1 : 0 }}
            transition={{ duration: 2.2, ease: 'easeInOut' }}
          />

          {/* Dots */}
          {[
            { cx: 120, cy: 75, show: showDots[0] },
            { cx: 240, cy: 45, show: showDots[1] },
            { cx: 320, cy: 15, show: showDots[2] },
          ].map(({ cx, cy, show }, i) => (
            <motion.circle
              key={i}
              cx={cx} cy={cy} r="5"
              fill="#D4AF37"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: show ? 1 : 0, opacity: show ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

// ─── MANIFESTO SECTION ────────────────────────────────────────────────────────

function ManifestoSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const words = MANIFESTO_QUOTE.split(' ');

  return (
    <section
      ref={ref}
      className="relative w-full bg-sage rounded-t-[4rem] py-36 px-6 overflow-hidden text-center"
    >
      {/* Noise texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="mNoise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#mNoise)" />
      </svg>

      {/* Giant decorative quote */}
      <div
        className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none select-none"
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          fontSize: 'clamp(100px, 18vw, 200px)',
          fontWeight: 700,
          color: 'rgba(255,255,255,0.06)',
          lineHeight: 1,
        }}
      >
        "
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Word-by-word reveal */}
        <p
          className="mb-6"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(26px, 4.5vw, 58px)',
            fontStyle: 'italic',
            fontWeight: 600,
            lineHeight: 1.35,
            letterSpacing: '-0.01em',
            color: 'rgba(250,250,248,0.92)',
          }}
        >
          {words.map((word, i) => {
            const isGold = word === 'beruntung.';
            return (
              <motion.span
                key={i}
                className="inline-block mr-[0.25em]"
                style={{ color: isGold ? '#D4AF37' : undefined }}
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
              >
                {word}
              </motion.span>
            );
          })}
        </p>

        <motion.p
          className="text-xs uppercase tracking-[0.12em] mb-14"
          style={{ color: 'rgba(250,250,248,0.4)', fontWeight: 500 }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: words.length * 0.07 + 0.3, duration: 0.8 }}
        >
          — Diriwayatkan dari ulama salaf
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: words.length * 0.07 + 0.6, duration: 0.8 }}
        >
          <Link href="/signup">
            <button
              className="
                border border-white/25 text-cream bg-transparent
                rounded-full px-10 py-4 text-base font-semibold
                transition-all duration-300
                hover:bg-white/10 hover:border-white/50 hover:scale-105
                active:scale-[0.97]
              "
              style={{ color: '#FAFAF8', letterSpacing: '0.01em' }}
            >
              Mulai Perjalananmu
            </button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50
        flex items-center justify-between
        transition-all duration-500
        ${scrolled
          ? 'px-8 py-3.5 bg-cream/70 backdrop-blur-xl border-b border-sage/10'
          : 'px-8 py-5 bg-transparent'}
      `}
    >
      <span
        className="text-xl font-semibold text-charcoal tracking-tight"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}
      >
        Muraqabah
      </span>

      <div className="hidden md:flex items-center gap-8">
        {NAV_LINKS.map(link => (
          <a
            key={link}
            href="#"
            className="text-sm font-medium text-muted hover:text-charcoal transition-colors duration-300"
          >
            {link}
          </a>
        ))}
        <Link href="/signup">
          <button
            className="
              bg-sage text-white text-sm font-semibold
              rounded-full px-5 py-2.5
              transition-all duration-300
              hover:bg-sage-dark hover:scale-[1.03]
              active:scale-[0.97]
            "
          >
            Masuk / Mulai
          </button>
        </Link>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 36 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.2, delay, ease: [0.215, 0.61, 0.355, 1] as const },
  });

  return (
    <section className="relative w-full min-h-[100dvh] flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 overflow-hidden">
      {/* ── Blobs ── */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.12, 1], rotate: [0, 6, -4, 0], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute w-[560px] h-[560px] bg-sage/20 rounded-full blur-[90px] -translate-x-[18%] -translate-y-[12%]"
        />
        <motion.div
          animate={{ scale: [1, 1.18, 0.95, 1], rotate: [0, -8, 10, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute w-[460px] h-[460px] bg-beige/80 rounded-full blur-[80px] translate-x-[22%] translate-y-[18%]"
        />
        <motion.div
          animate={{ scale: [1, 1.25, 1], rotate: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute w-[280px] h-[280px] bg-gold/6 rounded-full blur-[60px] translate-x-[40%] -translate-y-[5%]"
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        <motion.p
          {...fadeUp(0.2)}
          className="text-xs uppercase tracking-[0.14em] font-semibold text-sage mb-5"
        >
          Muraqabah · Muhasabah Harian
        </motion.p>

        <motion.h2
          {...fadeUp(0.4)}
          className="text-charcoal tracking-tight mb-0"
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(36px, 5.5vw, 72px)',
            fontWeight: 600,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}
        >
          Jurnal harianmu,
        </motion.h2>

        <motion.h1
          {...fadeUp(0.6)}
          style={{
            fontFamily: 'Cormorant Garamond, serif',
            fontSize: 'clamp(54px, 9.5vw, 124px)',
            fontStyle: 'italic',
            fontWeight: 700,
            color: '#889C85',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            marginBottom: '2rem',
          }}
        >
          dipahami dari hati.
        </motion.h1>

        <motion.p
          {...fadeUp(1.0)}
          className="text-base md:text-lg text-muted max-w-md mx-auto leading-relaxed mb-12 font-medium"
        >
          Tulis apa yang kamu rasakan. AI akan mengingatkan dengan ayat dan hadits, bukan menghakimi.
        </motion.p>

        <motion.div {...fadeUp(1.2)}>
          <Link href="/signup">
            <button
              className="
                bg-sage text-white rounded-full
                px-10 py-5 text-lg font-semibold
                shadow-[0_8px_32px_rgba(136,156,133,0.32)]
                transition-all duration-300
                hover:bg-sage-dark hover:shadow-[0_16px_48px_rgba(136,156,133,0.42)]
                hover:scale-[1.04] hover:-translate-y-0.5
                active:scale-[0.97]
              "
              style={{ letterSpacing: '0.01em' }}
            >
              Mulai Gratis (10 Entri)
            </button>
          </Link>
        </motion.div>
      </div>

      {/* ── Scroll hint ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[11px] uppercase tracking-[0.12em] text-sage font-medium">
          Gulir ke bawah
        </span>
        <motion.div
          animate={{ scaleY: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-12 bg-gradient-to-b from-transparent to-sage"
        />
      </motion.div>
    </section>
  );
}

// ─── FEATURES SECTION ─────────────────────────────────────────────────────────

function FeaturesSection() {
  const cards = [
    {
      num: '01',
      tag: '✦ Refleksi Mendalam',
      title: 'Ceritakan harimu,\nbiarkan AI merangkulmu.',
      desc: 'Tulis bebas. AI membaca pola emosimu dan merespons dengan ayat yang tepat, bukan jawaban generik.',
      demo: <TypewriterCard />,
      dark: false,
    },
    {
      num: '02',
      tag: '✦ Amal Tanpa Beban',
      title: 'Rayakan kemenangan\nkecilmu setiap hari.',
      desc: 'Track ibadah tanpa rasa bersalah. Setiap centang adalah pencapaian yang layak disyukuri.',
      demo: <ChecklistCard />,
      dark: false,
    },
    {
      num: '03',
      tag: '✦ Jejak Langkah',
      title: 'Lihat dirimu\nbertumbuh.',
      desc: 'Visualisasi perjalanan spiritual dan emosionalmu — bukan sekadar angka, tapi cermin jiwa.',
      demo: <PulseCard />,
      dark: true,
    },
  ];

  return (
    <section className="w-full py-32 px-6 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.215, 0.61, 0.355, 1] }}
          className="text-center mb-20"
        >
          <p className="text-xs uppercase tracking-[0.14em] font-semibold text-sage mb-4">
            Perjalanan Jiwamu
          </p>
          <h2
            className="text-charcoal mb-5 tracking-tight"
            style={{
              fontFamily: 'Cormorant Garamond, serif',
              fontSize: 'clamp(36px, 4.5vw, 58px)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Setiap hari,{' '}
            <em className="text-sage">sebuah langkah kecil.</em>
          </h2>
          <p className="text-muted text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Kami merancang setiap sudut Muraqabah agar terasa seperti ruang aman — tempatmu berdialog dengan diri sendiri dan Sang Pencipta.
          </p>
        </motion.div>

        {/* Cards – vertical stack */}
        <div className="flex flex-col gap-8">
          {cards.map((card, i) => (
            <motion.div
              key={card.num}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 1, delay: i * 0.12, ease: [0.215, 0.61, 0.355, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.35, ease: 'easeOut' } }}
              className={`
                relative rounded-[2.5rem] p-10 md:p-14 border overflow-hidden
                grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center
                min-h-[320px]
                transition-shadow duration-400
                hover:shadow-[0_24px_64px_rgba(136,156,133,0.18)]
                ${card.dark
                  ? 'bg-sage border-sage/0'
                  : 'bg-[#F5F3EE] border-sage/10'}
              `}
            >
              {/* Decorative number */}
              <span
                className="absolute top-6 right-10 select-none pointer-events-none"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: 96,
                  fontWeight: 700,
                  fontStyle: 'italic',
                  color: card.dark ? 'rgba(255,255,255,0.07)' : 'rgba(136,156,133,0.08)',
                  lineHeight: 1,
                }}
              >
                {card.num}
              </span>

              {/* Left: Text content */}
              <div className="flex flex-col justify-center relative z-10">
                {/* Tag */}
                <span
                  className={`
                    inline-flex items-center text-[11px] uppercase tracking-[0.1em] font-semibold
                    px-3.5 py-1.5 rounded-full mb-6 w-fit
                    ${card.dark
                      ? 'bg-white/12 text-white/80'
                      : 'bg-sage/12 text-sage-dark'}
                  `}
                >
                  {card.tag}
                </span>

                {/* Title */}
                <h3
                  className={`mb-4 tracking-tight ${card.dark ? 'text-cream' : 'text-charcoal'}`}
                  style={{
                    fontFamily: 'Cormorant Garamond, serif',
                    fontSize: 'clamp(26px, 2.5vw, 36px)',
                    fontWeight: 700,
                    lineHeight: 1.2,
                    whiteSpace: 'pre-line',
                  }}
                >
                  {card.title}
                </h3>

                {/* Desc */}
                <p
                  className={`text-sm md:text-base leading-relaxed max-w-md ${card.dark ? 'text-white/65' : 'text-muted'}`}
                >
                  {card.desc}
                </p>
              </div>

              {/* Right: Demo */}
              <div className="flex flex-col justify-center min-h-[280px]">
                {card.demo}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-charcoal w-full px-8 pt-20 pb-14">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div>
            <p
              className="text-cream/90 mb-3 tracking-tight"
              style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 28,
                fontWeight: 600,
              }}
            >
              Muraqabah
            </p>
            <p className="text-sm text-cream/35 max-w-[220px] leading-relaxed">
              Muraqabah digital — journaling harian dengan AI yang mengingatkan, bukan menghakimi.
            </p>
          </div>

          <div className="flex gap-16">
            {[
              { heading: 'Produk', links: ['Fitur', 'Harga', 'Roadmap'] },
              { heading: 'Komunitas', links: ['Twitter / X', 'WhatsApp', 'Tentang'] },
              { heading: 'Legal', links: ['Privasi', 'Syarat'] },
            ].map(col => (
              <div key={col.heading}>
                <h4 className="text-[11px] uppercase tracking-[0.12em] text-cream/30 font-semibold mb-4">
                  {col.heading}
                </h4>
                {col.links.map(link => (
                  <a
                    key={link}
                    href="#"
                    className="block text-sm text-cream/50 hover:text-cream/90 transition-colors duration-300 mb-2.5"
                  >
                    {link}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-cream/7 pt-10 text-center">
          <p
            className="mb-4 tracking-wider"
            style={{
              fontFamily: 'Amiri, serif',
              fontSize: 24,
              color: 'rgba(250,250,248,0.18)',
            }}
          >
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <p className="text-xs tracking-[0.06em] text-cream/20">
            © 2025 Muraqabah · Dibuat dengan ikhlas di Jawa Tengah 🇮🇩
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <>
      {/*
        Add to your globals.css or layout.tsx:

        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600&family=Amiri:wght@400;700&display=swap');

        And in your tailwind.config.ts extend:
        colors: {
          sage: '#889C85',
          'sage-dark': '#5a7057',
          gold: '#D4AF37',
          charcoal: '#1C1E1A',
          muted: '#6B7262',
          beige: '#E6E2D8',
          cream: '#FAFAF8',
          border: '#D8D4CC',
        },
        fontFamily: {
          serif: ['Cormorant Garamond', 'serif'],
          sans: ['Plus Jakarta Sans', 'sans-serif'],
          arabic: ['Amiri', 'serif'],
        },

        And in globals.css add:
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-blink { animation: blink 1s step-end infinite; }
      */}

      {/* Global paper noise overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-[9999]"
        style={{ opacity: 0.025 }}
        aria-hidden="true"
      >
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="paperNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#paperNoise)" />
        </svg>
      </div>

      <Navbar />

      <main className="flex flex-col w-full overflow-hidden bg-cream">
        <HeroSection />
        <FeaturesSection />
        <ManifestoSection />
        <Footer />
      </main>
    </>
  );
}