'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Instagram-stories-like modal for 7 slides
// Progress bar at top: slide number (1/7) + 7 progress lines + play button circle
// Click left half = previous slide, click right half = next slide
// Each slide: gradient outer bg → white content card → heading + images + quote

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
  // Slide 1 — لحظة السؤال: "بدأ بسؤال … فيه تدريب؟"
  {
    headingAr: 'بدأ بسؤال … " فيه تدريب؟ "',
    headingEn: '"It started with a question… "Is there training?" "',
    content: [
      { type: 'image', src: '/landing-k14.png', alt: 'Tweet: فيه تدريب؟', width: 635, height: 170 },
      { type: 'image', src: '/landing-z4-266_2045.png', alt: 'Person photo', width: 635, height: 644 },
      { type: 'text', textAr: '" مو كل سؤال عادي… بعض الأسئلة تغيّر مستقبلك للأفضل "', textEn: '" Not every question is ordinary… some questions change your future for the better "' },
    ],
  },
  // Slide 2 — الخطوة الأولى: "كان فيه قرار … وعزيمة"
  {
    headingAr: '" كان فيه قرار … وعزيمة بدء ماجد فيها يومه الأول "',
    headingEn: '" There was a decision… and determination Majed started his first day "',
    content: [
      { type: 'image', src: '/landing-k1-266_2070.png', alt: 'Majed first day', width: 635, height: 635 },
    ],
  },
  // Slide 3 — يصنع نفسه: "ما جلس يتفرج… كان يصنع نفسه"
  {
    headingAr: 'ما جلس يتفرج… كان يصنع نفسه ،،\nكل يوم كان يقرب أكثر من هدفه',
    headingEn: "He didn't just watch… he was building himself,\nEvery day he got closer to his goal",
    content: [
      { type: 'image', src: '/landing-z1-266_2224.png', alt: 'Person building himself', width: 635, height: 641 },
      { type: 'badge-overlay', src: '/landing-k9-266_2163.png', alt: 'Tweet screenshot', width: 635, height: 280 },
    ],
  },
  // Slide 4 — دليل يثبت مستواه: "مو بس تدريب… دليل يثبت مستواه"
  {
    headingAr: 'مو بس تدريب… دليل يثبت مستواه',
    headingEn: 'Not just training… proof that demonstrates his competence',
    content: [
      { type: 'image', src: '/landing-z8-266_2267.png', alt: 'Certificate', width: 591, height: 600 },
      { type: 'image', src: '/landing-k10.png', alt: 'Tweet with badges', width: 543, height: 158 },
      { type: 'image', src: '/landing-z3-266_2276.png', alt: 'Proof photo', width: 635, height: 370 },
      { type: 'badge-green', badgeLabel: 'تقرير 2015' },
    ],
  },
  // Slide 5 — كنا معه يوم بيوم: "ما تركناه لحاله"
  {
    headingAr: '"ما تركناه لحاله … كنا معه يوم بيوم"',
    headingEn: '"We didn\'t leave him alone… we were with him day by day"',
    content: [
      { type: 'badge-overlay', src: '/landing-k8-266_2368.png', alt: 'Tweet with Sparko badge', width: 635, height: 283 },
    ],
  },
  // Slide 6 — نجاح يجيب اصدقائه: "نجاح ماجد ما وقف عنده"
  {
    headingAr: '" نجاح ماجد ما وقف عنده ، بدأ يجيب اصدقائه "',
    headingEn: '" Majed\'s success didn\'t stop at him, he started bringing his friends "',
    content: [
      { type: 'image', src: '/landing-k12.png', alt: 'Tweet screenshot', width: 635, height: 178 },
      { type: 'image', src: '/landing-k7-266_2458.png', alt: 'Group photo', width: 635, height: 572 },
    ],
  },
  // Slide 7 — الفوز المستحق: "عرض وظيفي يليق بقدراتك"
  {
    headingAr: 'الفوز المستحق\n" عرض وظيفي يليق بقدراتك "',
    headingEn: 'The deserved victory\n" A job offer worthy of your capabilities "',
    content: [
      { type: 'badge-overlay', src: '/landing-k5-266_2550.png', alt: 'Tweet with badge', width: 635, height: 288 },
      { type: 'image', src: '/landing-z7-266_2611.png', alt: 'Job offer photo', width: 635, height: 475 },
      { type: 'text', textAr: 'القصة مو عن ماجد …\nالقصة ممكن تكون انت التالي ؟', textEn: 'The story isn\'t about Majed…\nThe story could be you next?' },
    ],
  },
];

export default function StoriesModal({ isOpen, onClose, initialSlide = 0 }: StoriesModalProps) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';
  const [currentSlide, setCurrentSlide] = useState(initialSlide);

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Reset slide on open
  useEffect(() => {
    if (isOpen) setCurrentSlide(initialSlide);
  }, [isOpen, initialSlide]);

  const goNext = useCallback(() => {
    if (currentSlide < TOTAL_SLIDES - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onClose();
    }
  }, [currentSlide, onClose]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  }, [currentSlide]);

  if (!isOpen) return null;

  const slide = slides[currentSlide];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}
    >
      {/* Outer modal frame — Figma: 770×1500 */}
      <div
        className="relative max-w-[770px] w-[92vw] max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273C65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '22px 22px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* ─── Progress Bar (Instagram Stories style) ─── */}
        {/* Figma: Frame 2121453363 | 723×80 | HORIZONTAL | SPACE_BETWEEN | counter=CENTER */}
        <div
          className="flex items-center w-full"
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
            height: '80px',
            padding: '0 0',
            marginBottom: '22px',
          }}
        >
          {/* Slide number: "1 / 7" | fontSize=24, wt=700, #FFFFFF */}
          <span
            className="font-ibm-plex font-bold text-white"
            style={{ fontSize: '24px', lineHeight: '24px' }}
          >
            {currentSlide + 1} / {TOTAL_SLIDES}
          </span>

          {/* Progress lines: 7 lines, 64px wide each, 12px gap */}
          {/* Active slide line = #FF5500, completed = #FFFFFF, upcoming = rgba(255,255,255,0.3) */}
          <div className="flex items-center" style={{ gap: '12px', padding: '4px 0' }}>
            {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: '64px',
                  height: '8px',
                  borderRadius: '4px',
                  background: i <= currentSlide
                    ? (i === currentSlide ? '#FF5500' : '#FFFFFF')
                    : 'rgba(255, 255, 255, 0.3)',
                  transition: 'background 0.3s ease',
                }}
              />
            ))}
          </div>

          {/* Close / Play button circle | 80×80, bg=#000000, cornerRadius=50 */}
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
            {/* X icon inside the circle */}
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
              <path d="M7 7L21 21M21 7L7 21" />
            </svg>
          </button>
        </div>

        {/* ─── Navigation touch areas ─── */}
        {/* Left side = previous, Right side = next (reversed for RTL) */}
        <div className="relative">
          {/* Left navigation area */}
          <div
            className="absolute top-0 bottom-0 z-20 cursor-pointer"
            style={{
              width: '30%',
              ...(isRTL ? { right: 0 } : { left: 0 }),
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isRTL) goNext();
              else goPrev();
            }}
          />
          {/* Right navigation area */}
          <div
            className="absolute top-0 bottom-0 z-20 cursor-pointer"
            style={{
              width: '30%',
              ...(isRTL ? { left: 0 } : { right: 0 }),
            }}
            onClick={(e) => {
              e.stopPropagation();
              if (isRTL) goPrev();
              else goNext();
            }}
          />
        </div>

        {/* ─── White Content Card ─── */}
        {/* Figma: "Co" | 723×1325 | WHITE bg | padding=44 | spacing=44 | cornerRadius=24 */}
        <div
          className="relative flex flex-col items-center"
          style={{
            background: '#FFFFFF',
            padding: '44px',
            borderRadius: '24px',
            gap: '44px',
          }}
        >
          {/* Content frame inside card | 635×auto | VERTICAL | spacing=120 | counter=CENTER */}
          <div
            className="flex flex-col items-center w-full"
            style={{ gap: '120px', maxWidth: '635px' }}
          >
            {/* Heading | fontSize=40, wt=700, lh=48px, color=#FF5500 */}
            <h2
              className="font-ibm-plex font-bold text-center whitespace-pre-line"
              style={{ fontSize: '40px', lineHeight: '48px', color: '#FF5500' }}
            >
              {t(slide.headingAr, slide.headingEn)}
            </h2>

            {/* Content items: images, text, badges */}
            <div className="flex flex-col items-center w-full" style={{ gap: '24px' }}>
              {slide.content.map((item, idx) => {
                if (item.type === 'image') {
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

                if (item.type === 'badge-overlay') {
                  return (
                    <div key={idx} className="w-full rounded-[24px] overflow-hidden">
                      <ImageOrPlaceholder
                        src={item.src || ''}
                        alt={item.alt || ''}
                        width={item.width || 635}
                        height={item.height || 280}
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

function ImageOrPlaceholder({ src, alt, width, height, label }: {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
}) {
  // Check if image file exists — if not, show a styled placeholder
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
          <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.3)' }}>Image pending — Figma token expired</span>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className="w-full h-auto object-cover"
      onError={() => setImgError(true)}
    />
  );
}
