'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLang } from '@/context/LanguageContext';

// ─── True Instagram Stories experience ────────────────────────────────────
// Features:
// 1. Auto-advance timer (6 seconds per slide)
// 2. Animated progress bars — active bar fills up over time
// 3. Hold to pause — press & hold freezes the timer
// 4. Tap left = previous, tap right = next (RTL-aware)
// 5. Slide transitions with fade effect
// 6. When timer finishes on last slide → close modal

const SLIDE_DURATION = 6000; // ms per slide (like Instagram ~5-7s)

interface StoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlide?: number;
}

// ─── Slide Data ───────────────────────────────────────────────────────────

interface SlideData {
  headingAr: string;
  headingEn: string;
  content: SlideContent[];
}

interface SlideContent {
  type: 'image' | 'text' | 'badge-green' | 'badge-overlay';
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  textAr?: string;
  textEn?: string;
  badgeLabel?: string;
}

const TOTAL_SLIDES = 7;

const slides: SlideData[] = [
  // Slide 1 — لحظة السؤال
  {
    headingAr: 'بدأ بسؤال … " فيه تدريب؟ "',
    headingEn: '"It started with a question… "Is there training?" "',
    content: [
      { type: 'image', src: '/slide1-k14.jpg.png', alt: 'Tweet: فيه تدريب؟', width: 635, height: 170 },
      { type: 'image', src: '/slide1-z4.jpg.png', alt: 'Person photo', width: 635, height: 644 },
      { type: 'text', textAr: '" مو كل سؤال عادي… بعض الأسئلة تغيّر مستقبلك للأفضل "', textEn: '" Not every question is ordinary… some questions change your future for the better "' },
    ],
  },
  // Slide 2 — الخطوة الأولى
  {
    headingAr: '" كان فيه قرار … وعزيمة بدء ماجد فيها يومه الأول "',
    headingEn: '" There was a decision… and determination Majed started his first day "',
    content: [
      { type: 'image', src: '/slide2-k1.jpg.png', alt: 'Majed first day', width: 635, height: 635 },
    ],
  },
  // Slide 3 — يصنع نفسه
  {
    headingAr: 'ما جلس يتفرج… كان يصنع نفسه ،،\nكل يوم كان يقرب أكثر من هدفه',
    headingEn: "He didn't just watch… he was building himself,\nEvery day he got closer to his goal",
    content: [
      { type: 'image', src: '/slide3-z1.jpg.png', alt: 'Person building himself', width: 635, height: 641 },
      { type: 'badge-overlay', src: '/slide3-k9.jpg.png', alt: 'Tweet screenshot', width: 635, height: 280 },
    ],
  },
  // Slide 4 — دليل يثبت مستواه
  {
    headingAr: 'مو بس تدريب… دليل يثبت مستواه',
    headingEn: 'Not just training… proof that demonstrates his competence',
    content: [
      { type: 'image', src: '/slide4-z8.jpg.png', alt: 'Certificate', width: 591, height: 600 },
      { type: 'image', src: '/slide4-k10.jpg.png', alt: 'Tweet with badges', width: 543, height: 158 },
      { type: 'image', src: '/slide4-z3.jpg.png', alt: 'Proof photo', width: 635, height: 370 },
      { type: 'badge-green', badgeLabel: 'تقرير 2015' },
    ],
  },
  // Slide 5 — كنا معه يوم بيوم
  {
    headingAr: '"ما تركناه لحاله … كنا معه يوم بيوم"',
    headingEn: '"We didn\'t leave him alone… we were with him day by day"',
    content: [
      { type: 'badge-overlay', src: '/slide5-k8.jpg.png', alt: 'Tweet with Sparko badge', width: 635, height: 283 },
    ],
  },
  // Slide 6 — نجاح يجيب اصدقائه
  {
    headingAr: '" نجاح ماجد ما وقف عنده ، بدأ يجيب اصدقائه "',
    headingEn: '" Majed\'s success didn\'t stop at him, he started bringing his friends "',
    content: [
      { type: 'image', src: '/slide8-k12.jpg.png', alt: 'Tweet screenshot', width: 635, height: 178 },
      { type: 'image', src: '/slide8-k7.jpg.png', alt: 'Group photo', width: 635, height: 572 },
    ],
  },
  // Slide 7 — الفوز المستحق
  {
    headingAr: 'الفوز المستحق\n" عرض وظيفي يليق بقدراتك "',
    headingEn: 'The deserved victory\n" A job offer worthy of your capabilities "',
    content: [
      { type: 'badge-overlay', src: '/slide7-k5.jpg.png', alt: 'Tweet with badge', width: 635, height: 288 },
      { type: 'image', src: '/slide7-z7.jpg.png', alt: 'Job offer photo', width: 635, height: 475 },
      { type: 'text', textAr: 'القصة مو عن ماجد …\nالقصة ممكن تكون انت التالي ؟', textEn: 'The story isn\'t about Majed…\nThe story could be you next?' },
    ],
  },
];

export default function StoriesModal({ isOpen, onClose, initialSlide = 0 }: StoriesModalProps) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';
  const [currentSlide, setCurrentSlide] = useState(initialSlide);
  const [progress, setProgress] = useState(0); // 0 → 100 for current bar animation
  const [isPaused, setIsPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);

  // ─── Preload ALL slide images instantly when modal opens ──────────
  useEffect(() => {
    if (isOpen) {
      ALL_SLIDE_IMAGE_SRCs.forEach(src => {
        const img = new Image();
        img.src = src;
      });
    }
  }, [isOpen]);

  // ─── Lock body scroll ────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ─── Reset slide on open ─────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setCurrentSlide(initialSlide);
      setProgress(0);
      setIsPaused(false);
      setIsHolding(false);
    }
  }, [isOpen, initialSlide]);

  // ─── Auto-advance timer ──────────────────────────────────────────────
  // Animates progress from 0 → 100 over SLIDE_DURATION ms
  // When complete, auto-advances to next slide (or closes on last)

  const startTimer = useCallback(() => {
    // Clear any existing timer
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    startTimeRef.current = Date.now() - elapsedRef.current;
    const intervalMs = 50; // update every 50ms for smooth animation

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);

      if (pct >= 100) {
        // Auto-advance
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        elapsedRef.current = 0;
        if (currentSlide < TOTAL_SLIDES - 1) {
          setCurrentSlide(prev => prev + 1);
          setProgress(0);
        } else {
          onClose();
        }
      }
    }, intervalMs);
  }, [currentSlide, onClose]);

  // Start/restart timer when slide changes or pause state changes
  useEffect(() => {
    if (isOpen && !isPaused) {
      elapsedRef.current = (progress / 100) * SLIDE_DURATION;
      startTimer();
    } else if (isPaused && timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
      elapsedRef.current = (progress / 100) * SLIDE_DURATION;
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isOpen, isPaused, currentSlide, startTimer]);

  // ─── Navigation ─────────────────────────────────────────────────────
  const goNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide(currentSlide + 1);
      setProgress(0);
      elapsedRef.current = 0;
      setIsPaused(false);
    } else {
      onClose();
    }
  }, [currentSlide, onClose]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setProgress(0);
      elapsedRef.current = 0;
      setIsPaused(false);
    }
  }, [currentSlide]);

  // ─── Hold to pause ──────────────────────────────────────────────────
  const handleHoldStart = useCallback(() => {
    setIsHolding(true);
    setIsPaused(true);
  }, []);

  const handleHoldEnd = useCallback(() => {
    setIsHolding(false);
    setIsPaused(false);
  }, []);

  // ─── Keyboard navigation ────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (isRTL) goPrev();
        else goNext();
      } else if (e.key === 'ArrowLeft') {
        if (isRTL) goNext();
        else goPrev();
      } else if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, goNext, goPrev, onClose, isRTL]);

  if (!isOpen) return null;

  const slide = slides[currentSlide];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}
    >
      {/* ─── Outer modal frame ─── */}
      <div
        className="relative max-w-[770px] w-[92vw] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleHoldStart}
        onTouchEnd={handleHoldEnd}
        onMouseDown={handleHoldStart}
        onMouseUp={handleHoldEnd}
        style={{
          background: 'linear-gradient(180deg, #273C65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '22px 22px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          userSelect: 'none',
          touchAction: 'manipulation',
        }}
      >
        {/* ─── Animated Progress Bars (Instagram Stories style) ─── */}
        {/* Each bar: outer container (dark bg) + inner fill that animates width */}
        <div
          className="flex items-center w-full"
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '80px',
            marginBottom: '22px',
          }}
        >
          {/* Slide number */}
          <span
            className="font-ibm-plex font-bold text-white"
            style={{ fontSize: '24px', lineHeight: '24px' }}
          >
            {currentSlide + 1} / {TOTAL_SLIDES}
          </span>

          {/* Progress bars — animated like Instagram */}
          <div className="flex items-center flex-1 mx-[16px]" style={{ gap: '6px' }}>
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <div
                key={i}
                className="relative overflow-hidden"
                style={{
                  flex: 1,
                  height: '8px',
                  borderRadius: '4px',
                  background: 'rgba(255, 255, 255, 0.3)',
                }}
              >
                {/* Fill bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    ...(isRTL ? { right: 0 } : { left: 0 }),
                    height: '100%',
                    borderRadius: '4px',
                    width: i < currentSlide
                      ? '100%'                           // completed → full
                      : i === currentSlide
                        ? `${progress}%`                   // active → animated %
                        : '0%',                            // upcoming → empty
                    background: i === currentSlide
                      ? '#FF5500'                          // active = orange
                      : '#FFFFFF',                         // completed = white
                    transition: i === currentSlide
                      ? 'none'                             // active = smooth interval, no CSS transition
                      : 'width 0.3s ease',                 // completed/upcoming = snap transition
                  }}
                />
              </div>
            ))}
          </div>

          {/* Close button circle */}
          <button
            onClick={onClose}
            className="flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: '#000000',
              border: '3px solid rgba(255, 85, 0, 0.8)',
              boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M7 7L21 21M21 7L7 21" />
            </svg>
          </button>
        </div>

        {/* ─── Navigation touch areas ─── */}
        {/* Instagram: left half = prev, right half = next */}
        <div className="relative">
          {/* Left tap area (prev in LTR, next in RTL) */}
          <div
            className="absolute top-0 bottom-0 z-20 cursor-pointer"
            style={{
              width: '50%',
              ...(isRTL ? { right: 0 } : { left: 0 }),
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isRTL) goNext();
              else goPrev();
            }}
          />
          {/* Right tap area (next in LTR, prev in RTL) */}
          <div
            className="absolute top-0 bottom-0 z-20 cursor-pointer"
            style={{
              width: '50%',
              ...(isRTL ? { left: 0 } : { right: 0 }),
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isRTL) goPrev();
              else goNext();
            }}
          />
        </div>

        {/* ─── Pause indicator ─── */}
        {isHolding && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="white" opacity="0.7">
              <rect x="14" y="10" width="6" height="28" rx="2" />
              <rect x="28" y="10" width="6" height="28" rx="2" />
            </svg>
          </div>
        )}

        {/* ─── Hidden preload container: ALL slides pre-rendered but invisible ─── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '726px',
            visibility: 'hidden',
            pointerEvents: 'none',
            zIndex: -1,
            top: 0,
            left: 0,
          }}
        >
          {slides.map((s, si) => (
            <div key={si} style={{ padding: '44px' }}>
              {s.content.filter(c => c.src).map((item, idx) => (
                <img
                  key={idx}
                  src={item.src}
                  alt=""
                  loading="eager"
                  decoding="sync"
                  style={{ width: item.width || 635, height: item.height || 400 }}
                />
              ))}
            </div>
          ))}
        </div>

        {/* ─── White Content Card ─── */}
        <div
          className="relative flex flex-col items-center"
          style={{
            background: '#FFFFFF',
            padding: '44px',
            borderRadius: '24px',
            gap: '44px',
          }}
        >
          <div
            className="flex flex-col items-center w-full"
            style={{ gap: '120px', maxWidth: '635px' }}
          >
            {/* Heading */}
            <h2
              className="font-ibm-plex font-bold text-center whitespace-pre-line"
              style={{ fontSize: '40px', lineHeight: '48px', color: '#FF5500' }}
            >
              {t(slide.headingAr, slide.headingEn)}
            </h2>

            {/* Content items */}
            <div className="flex flex-col items-center w-full" style={{ gap: '24px' }}>
              {slide.content.map((item, idx) => {
                if (item.type === 'image' || item.type === 'badge-overlay') {
                  return (
                    <div key={idx} className="w-full rounded-[24px] overflow-hidden">
                      <ImageOrPlaceholder
                        src={item.src || ''}
                        alt={item.alt || ''}
                        width={item.width || 635}
                        height={item.height || 400}
                        label={item.alt || ''}
                      />
                    </div>
                  );
                }

                if (item.type === 'text') {
                  return (
                    <p
                      key={idx}
                      className="font-ibm-plex font-bold text-center whitespace-pre-line"
                      style={{ fontSize: '40px', lineHeight: '58px', color: '#FF5500' }}
                    >
                      {t(item.textAr || '', item.textEn || '')}
                    </p>
                  );
                }

                if (item.type === 'badge-green') {
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-center rounded-[24px] font-ibm-plex font-bold"
                      style={{
                        background: '#00D084',
                        color: '#FFFFFF',
                        fontSize: '32px',
                        fontWeight: 700,
                        lineHeight: '48px',
                        width: '189px',
                        height: '88px',
                      }}
                    >
                      {t(item.badgeLabel || '', item.badgeLabel || '2015 Report')}
                    </div>
                  );
                }

                return null;
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ImageOrPlaceholder ───────────────────────────────────────────────────

// Collect ALL slide image URLs for preloading
const ALL_SLIDE_IMAGE_SRCs = slides.flatMap(s => s.content.filter(c => c.src).map(c => c.src!));

function ImageOrPlaceholder({ src, alt, width, height, label }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}) {
  const [imgError, setImgError] = useState(false);

  if (imgError || !src) {
    return (
      <div
        className="flex items-center justify-center rounded-[24px]"
        style={{
          width: '100%',
          height: `${Math.min(height, 500)}px`,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          color: 'rgba(255, 255, 255, 0.5)',
          fontSize: '16px',
          fontFamily: 'IBM Plex Sans Arabic, sans-serif',
          border: '2px dashed rgba(255, 85, 0, 0.4)',
          borderRadius: '24px',
          textAlign: 'center',
          padding: '24px',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="rgba(255,85,0,0.5)" strokeWidth="2">
            <rect x="4" y="4" width="32" height="32" rx="4" />
            <path d="M4 28L14 18L22 26L28 20L36 28" />
            <circle cx="14" cy="14" r="3" />
          </svg>
          <span style={{ color: 'rgba(255, 85, 0, 0.7)', fontWeight: 600 }}>{label}</span>
          <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.3)' }}>Image not available</span>
        </div>
      </div>
    );
  }

  // Use native <img> with loading="eager" for instant display (no lazy loading)
  return (
    <img
      src={src}
      alt={alt}
      loading="eager"
      decoding="sync"
      className="w-full h-auto object-cover"
      style={{ display: 'block' }}
      onError={() => setImgError(true)}
    />
  );
}
