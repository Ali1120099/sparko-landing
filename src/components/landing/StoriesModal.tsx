'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useLang } from '@/context/LanguageContext';

// ─── True Instagram Stories ────────────────────────────────────────────
// 1. Auto-advance timer (6s per slide)
// 2. Animated progress bars
// 3. Hold to pause (long press >300ms)
// 4. Explicit left/right arrow navigation buttons (RTL-aware)
// 5. Last slide stays open when timer finishes
// 6. All images preloaded — instant display
// 7. Smooth slide transitions (fade-out → swap → fade-in)
// 8. No scroll needed — content fits in viewport

const SLIDE_DURATION = 6000;
const HOLD_THRESHOLD = 300;
const TRANSITION_OUT_MS = 180;
const TRANSITION_IN_MS = 220;

interface StoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSlide?: number;
}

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
  {
    headingAr: 'بدأ بسؤال … " فيه تدريب؟ "',
    headingEn: '"It started with a question… "Is there training?" "',
    content: [
      { type: 'image', src: '/slide1-k14.jpg.webp', alt: 'Tweet: فيه تدريب؟', width: 635, height: 170 },
      { type: 'image', src: '/slide1-z4.jpg.webp', alt: 'Person photo', width: 635, height: 644 },
      { type: 'text', textAr: '" مو كل سؤال عادي… بعض الأسئلة تغيّر مستقبلك للأفضل "', textEn: '" Not every question is ordinary… some questions change your future for the better "' },
    ],
  },
  {
    headingAr: '" كان فيه قرار … وعزيمة بدء ماجد فيها يومه الأول "',
    headingEn: '" There was a decision… and determination Majed started his first day "',
    content: [
      { type: 'image', src: '/slide2-k1.jpg.webp', alt: 'Majed first day', width: 635, height: 635 },
    ],
  },
  {
    headingAr: 'ما جلس يتفرج… كان يصنع نفسه ،،\nكل يوم كان يقرب أكثر من هدفه',
    headingEn: "He didn't just watch… he was building himself,\nEvery day he got closer to his goal",
    content: [
      { type: 'image', src: '/slide3-z1.jpg.webp', alt: 'Person building himself', width: 635, height: 641 },
      { type: 'badge-overlay', src: '/slide3-k9.jpg.webp', alt: 'Tweet screenshot', width: 635, height: 280 },
    ],
  },
  {
    headingAr: 'مو بس تدريب… دليل يثبت مستواه',
    headingEn: 'Not just training… proof that demonstrates his competence',
    content: [
      { type: 'image', src: '/slide4-z8.jpg.webp', alt: 'Certificate', width: 591, height: 600 },
      { type: 'image', src: '/slide4-k10.jpg.webp', alt: 'Tweet with badges', width: 543, height: 158 },
      { type: 'image', src: '/slide4-z3.jpg.webp', alt: 'Proof photo', width: 635, height: 370 },
      { type: 'badge-green', badgeLabel: 'تقرير 2015' },
    ],
  },
  {
    headingAr: '"ما تركناه لحاله … كنا معه يوم بيوم"',
    headingEn: '"We didn\'t leave him alone… we were with him day by day"',
    content: [
      { type: 'badge-overlay', src: '/slide5-k8.jpg.webp', alt: 'Tweet with Sparko badge', width: 635, height: 283 },
    ],
  },
  {
    headingAr: '" نجاح ماجد ما وقف عنده ، بدأ يجيب اصدقائه "',
    headingEn: '" Majed\'s success didn\'t stop at him, he started bringing his friends "',
    content: [
      { type: 'image', src: '/slide8-k12.jpg.webp', alt: 'Tweet screenshot', width: 635, height: 178 },
      { type: 'image', src: '/slide8-k7.jpg.webp', alt: 'Group photo', width: 635, height: 572 },
    ],
  },
  {
    headingAr: 'الفوز المستحق\n" عرض وظيفي يليق بقدراتك "',
    headingEn: 'The deserved victory\n" A job offer worthy of your capabilities "',
    content: [
      { type: 'badge-overlay', src: '/slide7-k5.jpg.webp', alt: 'Tweet with badge', width: 635, height: 288 },
      { type: 'image', src: '/slide7-z7.jpg.webp', alt: 'Job offer photo', width: 635, height: 475 },
      { type: 'text', textAr: 'القصة مو عن ماجد …\nالقصة ممكن تكون انت التالي ؟', textEn: 'The story isn\'t about Majed…\nThe story could be you next?' },
    ],
  },
];

const ALL_SLIDE_IMAGE_SRCs = slides.flatMap(s => s.content.filter(c => c.src).map(c => c.src!));

const preloadedImages: Record<string, boolean> = {};
if (typeof window !== 'undefined') {
  ALL_SLIDE_IMAGE_SRCs.forEach(src => {
    const img = new window.Image();
    img.onload = () => { preloadedImages[src] = true; };
    img.onerror = () => { preloadedImages[src] = false; };
    img.src = src;
    if (img.complete && img.naturalWidth > 0) preloadedImages[src] = true;
  });
}

export default function StoriesModal({ isOpen, onClose, initialSlide = 0 }: StoriesModalProps) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';

  const [currentSlide, setCurrentSlide] = useState(initialSlide);
  const [displayedSlide, setDisplayedSlide] = useState(initialSlide);
  const [transitionPhase, setTransitionPhase] = useState<'none' | 'out' | 'in'>('none');
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHolding, setIsHolding] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);
  const elapsedRef = useRef<number>(0);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Hold-to-pause refs
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const didHoldRef = useRef<boolean>(false);

  // ─── Lock body scroll ────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // ─── Reset on open ────────────────────────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setCurrentSlide(initialSlide);
      setDisplayedSlide(initialSlide);
      setProgress(0);
      setIsPaused(false);
      setIsHolding(false);
      setTransitionPhase('none');
      elapsedRef.current = 0;
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
    }
  }, [isOpen, initialSlide]);

  // ─── Transition: fade-out → swap → fade-in ────────────────────────
  useEffect(() => {
    if (currentSlide === displayedSlide) return;
    if (transitionPhase !== 'none') return;

    setTransitionPhase('out');

    transitionTimerRef.current = setTimeout(() => {
      setDisplayedSlide(currentSlide);
      setTransitionPhase('in');

      transitionTimerRef.current = setTimeout(() => {
        setTransitionPhase('none');
        transitionTimerRef.current = null;
      }, TRANSITION_IN_MS);
    }, TRANSITION_OUT_MS);

    return () => {
      if (transitionTimerRef.current) {
        clearTimeout(transitionTimerRef.current);
        transitionTimerRef.current = null;
      }
    };
  }, [currentSlide, displayedSlide, transitionPhase]);

  // ─── Auto-advance timer ──────────────────────────────────────────
  const startTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    startTimeRef.current = Date.now() - elapsedRef.current;

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / SLIDE_DURATION) * 100, 100);
      setProgress(pct);

      if (pct >= 100) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        elapsedRef.current = SLIDE_DURATION;

        if (currentSlide >= TOTAL_SLIDES - 1) {
          setIsPaused(true);
          return;
        }

        setCurrentSlide(prev => prev + 1);
        setProgress(0);
        elapsedRef.current = 0;
      }
    }, 50);
  }, [currentSlide]);

  useEffect(() => {
    if (isOpen && !isPaused && transitionPhase === 'none') {
      elapsedRef.current = (progress / 100) * SLIDE_DURATION;
      startTimer();
    } else if ((isPaused || transitionPhase !== 'none') && timerRef.current) {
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
  }, [isOpen, isPaused, currentSlide, startTimer, transitionPhase]);

  // ─── Navigation ─────────────────────────────────────────────────────
  const goNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide(currentSlide + 1);
      setProgress(0);
      elapsedRef.current = 0;
      setIsPaused(false);
      setIsHolding(false);
    }
  }, [currentSlide]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
      setProgress(0);
      elapsedRef.current = 0;
      setIsPaused(false);
      setIsHolding(false);
    }
  }, [currentSlide]);

  // ─── Hold to pause (on content area) ────────────────────────────────
  const handleContentPointerDown = useCallback(() => {
    didHoldRef.current = false;
    holdTimerRef.current = setTimeout(() => {
      didHoldRef.current = true;
      setIsHolding(true);
      setIsPaused(true);
    }, HOLD_THRESHOLD);
  }, []);

  const handleContentPointerUp = useCallback(() => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (didHoldRef.current) {
      setIsHolding(false);
      if (currentSlide >= TOTAL_SLIDES - 1 && progress >= 100) {
        // stay paused on completed last slide
      } else {
        setIsPaused(false);
      }
    }
  }, [currentSlide, progress]);

  // ─── Keyboard ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { if (isRTL) goPrev(); else goNext(); }
      else if (e.key === 'ArrowLeft') { if (isRTL) goNext(); else goPrev(); }
      else if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, goNext, goPrev, onClose, isRTL]);

  if (!isOpen) return null;

  const slide = slides[displayedSlide];

  const contentOpacity = transitionPhase === 'out' ? 0
    : transitionPhase === 'in' ? 1
    : 1;

  const contentTransition = transitionPhase === 'out'
    ? `opacity ${TRANSITION_OUT_MS}ms ease-out`
    : transitionPhase === 'in'
      ? `opacity ${TRANSITION_IN_MS}ms ease-in`
      : 'none';

  // RTL: left arrow = next, right arrow = prev
  // LTR: left arrow = prev, right arrow = next
  const leftArrowAction = isRTL ? goNext : goPrev;
  const rightArrowAction = isRTL ? goPrev : goNext;
  const leftArrowDisabled = isRTL ? currentSlide >= TOTAL_SLIDES - 1 : currentSlide <= 0;
  const rightArrowDisabled = isRTL ? currentSlide <= 0 : currentSlide >= TOTAL_SLIDES - 1;

  // Chevron SVGs (pointing left and right)
  const chevronLeft = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
  const chevronRight = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}
    >
      {/* ─── Outer modal frame ─── */}
      <div
        className="relative max-w-[770px] w-[92vw]"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273C65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '16px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          userSelect: 'none',
          touchAction: 'manipulation',
          maxHeight: '92vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* ─── Progress Bars (fixed, doesn't scroll) ─── */}
        <div
          className="flex items-center w-full shrink-0"
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '40px',
            marginBottom: '8px',
          }}
        >
          <span
            className="font-ibm-plex font-bold text-white"
            style={{ fontSize: '16px', lineHeight: '16px' }}
          >
            {currentSlide + 1} / {TOTAL_SLIDES}
          </span>

          <div className="flex items-center flex-1 mx-[12px]" style={{ gap: '4px' }}>
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <div
                key={i}
                className="relative overflow-hidden"
                style={{ flex: 1, height: '5px', borderRadius: '3px', background: 'rgba(255, 255, 255, 0.3)' }}
              >
                <div
                  style={{
                    position: 'absolute', top: 0,
                    ...(isRTL ? { right: 0 } : { left: 0 }),
                    height: '100%', borderRadius: '3px',
                    width: i < currentSlide ? '100%' : i === currentSlide ? `${progress}%` : '0%',
                    background: i === currentSlide ? '#FF5500' : '#FFFFFF',
                    transition: i === currentSlide ? 'none' : 'width 0.3s ease',
                  }}
                />
              </div>
            ))}
          </div>

          {/* Close button */}
          <button
            onClick={(e) => { e.stopPropagation(); onClose(); }}
            className="flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shrink-0"
            style={{
              width: '36px', height: '36px', borderRadius: '50%',
              background: '#000000', border: '3px solid rgba(255, 85, 0, 0.8)',
              boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M7 7L21 21M21 7L7 21" />
            </svg>
          </button>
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

        {/* ─── Content area (no scroll, fits viewport) ─── */}
        <div
          className="relative flex-1 min-h-0 overflow-hidden"
          onPointerDown={handleContentPointerDown}
          onPointerUp={handleContentPointerUp}
        >
          {/* ─── White Content Card ─── */}
          <div
            className="flex flex-col items-center h-full"
            style={{
              background: '#FFFFFF',
              padding: '20px 24px',
              borderRadius: '24px',
              gap: '16px',
              opacity: contentOpacity,
              transition: contentTransition,
              overflow: 'hidden',
            }}
          >
            <div className="flex flex-col items-center w-full h-full" style={{ gap: '16px', maxWidth: '635px' }}>
              {/* Heading */}
              <h2
                className="font-ibm-plex font-bold text-center whitespace-pre-line shrink-0"
                style={{ fontSize: '28px', lineHeight: '36px', color: '#FF5500' }}
              >
                {t(slide.headingAr, slide.headingEn)}
              </h2>

              {/* Content items — flex-1 with overflow hidden */}
              <div className="flex flex-col items-center w-full flex-1 min-h-0 overflow-hidden" style={{ gap: '12px' }}>
                {slide.content.map((item, idx) => {
                  if (item.type === 'image' || item.type === 'badge-overlay') {
                    return (
                      <div key={idx} className="w-full rounded-[12px] overflow-hidden shrink-0" style={{ maxHeight: '45%' }}>
                        <PreloadedImage
                          src={item.src || ''}
                          alt={item.alt || ''}
                          width={item.width || 635}
                          height={item.height || 400}
                          label={item.alt || ''}
                          fitMode="contain"
                        />
                      </div>
                    );
                  }

                  if (item.type === 'text') {
                    return (
                      <p
                        key={idx}
                        className="font-ibm-plex font-bold text-center whitespace-pre-line shrink-0"
                        style={{ fontSize: '24px', lineHeight: '34px', color: '#FF5500' }}
                      >
                        {t(item.textAr || '', item.textEn || '')}
                      </p>
                    );
                  }

                  if (item.type === 'badge-green') {
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-center rounded-[12px] font-ibm-plex font-bold shrink-0"
                        style={{
                          background: '#00D084', color: '#FFFFFF',
                          fontSize: '20px', fontWeight: 700, lineHeight: '30px',
                          width: '140px', height: '60px',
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

          {/* ─── LEFT Arrow Button ─── */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (!leftArrowDisabled) leftArrowAction();
            }}
            className="absolute z-20 flex items-center justify-center cursor-pointer hover:scale-110 transition-all"
            style={{
              top: '50%',
              transform: 'translateY(-50%)',
              ...(isRTL ? { right: '8px' } : { left: '8px' }),
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: leftArrowDisabled
                ? 'rgba(0, 0, 0, 0.25)'
                : 'rgba(0, 0, 0, 0.5)',
              border: 'none',
              color: leftArrowDisabled ? 'rgba(255, 255, 255, 0.3)' : '#FFFFFF',
              boxShadow: leftArrowDisabled ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.3)',
              opacity: leftArrowDisabled ? 0.4 : 1,
              pointerEvents: leftArrowDisabled ? 'none' : 'auto',
            }}
          >
            {isRTL ? chevronRight : chevronLeft}
          </button>

          {/* ─── RIGHT Arrow Button ─── */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (!rightArrowDisabled) rightArrowAction();
            }}
            className="absolute z-20 flex items-center justify-center cursor-pointer hover:scale-110 transition-all"
            style={{
              top: '50%',
              transform: 'translateY(-50%)',
              ...(isRTL ? { left: '8px' } : { right: '8px' }),
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: rightArrowDisabled
                ? 'rgba(0, 0, 0, 0.25)'
                : 'rgba(0, 0, 0, 0.5)',
              border: 'none',
              color: rightArrowDisabled ? 'rgba(255, 255, 255, 0.3)' : '#FFFFFF',
              boxShadow: rightArrowDisabled ? 'none' : '0 2px 8px rgba(0, 0, 0, 0.3)',
              opacity: rightArrowDisabled ? 0.4 : 1,
              pointerEvents: rightArrowDisabled ? 'none' : 'auto',
            }}
          >
            {isRTL ? chevronLeft : chevronRight}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PreloadedImage ───────────────────────────────────────────────────────

function PreloadedImage({ src, alt, width, height, label, fitMode }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  fitMode?: 'cover' | 'contain';
}) {
  const [imgError, setImgError] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(() => preloadedImages[src] === true);

  const objectFit = fitMode || 'cover';

  if (imgError || !src) {
    return (
      <div
        className="flex items-center justify-center rounded-[12px]"
        style={{
          width: '100%', aspectRatio: `${width}/${height}`,
          background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
          color: 'rgba(255, 255, 255, 0.5)', fontSize: '14px',
          fontFamily: 'IBM Plex Sans Arabic, sans-serif',
          border: '2px dashed rgba(255, 85, 0, 0.4)',
          borderRadius: '12px', textAlign: 'center', padding: '16px',
          maxHeight: '100%',
        }}
      >
        <span style={{ color: 'rgba(255, 85, 0, 0.7)', fontWeight: 600 }}>{label}</span>
      </div>
    );
  }

  if (imgLoaded) {
    return (
      <img
        src={src} alt={alt} loading="eager" decoding="sync"
        className="w-full h-auto"
        style={{ display: 'block', maxHeight: '100%', objectFit }}
        onError={() => setImgError(true)}
      />
    );
  }

  // Loading placeholder
  return (
    <div
      className="relative rounded-[12px] overflow-hidden"
      style={{
        width: '100%', aspectRatio: `${width}/${height}`,
        background: 'linear-gradient(135deg, #273C65 0%, #182B51 50%, #0f1d3a 100%)',
        maxHeight: '100%',
      }}
    >
      <img
        src={src} alt={alt} loading="eager" decoding="sync"
        onLoad={() => setImgLoaded(true)}
        onError={() => setImgError(true)}
        style={{
          position: 'absolute', top: 0, left: 0,
          width: '100%', height: '100%', objectFit,
          opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.15s ease',
          display: 'block', maxHeight: '100%',
        }}
      />
      {!imgLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div style={{
            width: '32px', height: '32px',
            border: '3px solid rgba(255, 85, 0, 0.3)', borderTopColor: '#FF5500',
            borderRadius: '50%', animation: 'spin 0.8s linear infinite',
          }} />
        </div>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
