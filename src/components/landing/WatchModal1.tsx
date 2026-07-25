'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 1: "ما هي تجربة واحدة … تجارب حقيقية تتكرر كل يوم"
// Figma: 818×1669, gradient bg, white card (cornerRadius=24, padding=44, VERTICAL spacing=44)
// Content: heading (fontSize=40, wt=700) + two-column strip (HORIZONTAL, spacing=46)
// Left column: 9 stacked items (VERTICAL spacing=62, each 200×86, cornerRadius≈20, bg white)
//   Items: Sparko logos + brand icons + small images
// Right column: 3 stacked person image groups (VERTICAL spacing=44, each 418×408)
//   Each: photo with colored overlay + Sparko logo badge

// The 9 left-column items from Figma analysis:
// [0] Frame 2121453312 - Sparko logo (Clip path group - purple vectors)
// [1] Frame 2121453322 - Image 11 (IMAGE fill)
// [2] Frame 2121453314 - Brand design (vector icons - purple/green/grey)
// [3] Frame 2121453323 - Sparko logo (Clip path group)
// [4] Frame 2121453324 - Image 12 (IMAGE fill)
// [5] Frame 2121453321 - Image 13 (IMAGE fill)
// [6] Frame 2121453325 - Sparko logo (Clip path group)
// [7] Frame 2121453318 - Image 14 (IMAGE fill)
// [8] Frame 2121453319 - Image 15 (IMAGE fill)

interface WatchModal1Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WatchModal1({ isOpen, onClose }: WatchModal1Props) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
      style={{ background: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="relative max-w-[818px] w-[90vw] max-h-[85vh] overflow-y-auto rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273B65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 254, 254, 0.4)',
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-[16px] z-10 w-[40px] h-[40px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          style={{
            left: lang === 'ar' ? '16px' : 'auto',
            right: lang === 'ar' ? 'auto' : '16px',
          }}
          aria-label={t('إغلاق', 'Close')}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M5 5L15 15M15 5L5 15" />
          </svg>
        </button>

        {/* Blue glow line at bottom */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px]"
          style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
        />

        {/* Content container — white background */}
        {/* Figma: VERTICAL, center, spacing=44, padding=44, cornerRadius=24, fill=white */}
        <div
          className="relative rounded-[24px] flex flex-col items-center"
          style={{
            background: 'rgba(255, 255, 255, 1)',
            padding: '44px',
            gap: '44px',
          }}
        >
          {/* Heading */}
          {/* Figma: TEXT fontSize=40, wt=700, lh=48 */}
          <h2
            className="font-ibm-plex font-bold text-center whitespace-pre-line"
            style={{ fontSize: '40px', lineHeight: '48px', color: '#2B2D2F' }}
          >
            {t('ما هي تجربة واحدة …\nتجارب حقيقية تتكرر كل يوم', 'What is one experience…\nReal experiences that repeat every day')}
          </h2>

          {/* Two columns: left (9 stacked cards) + right (3 person images) */}
          {/* Figma: HORIZONTAL, spacing=46, center */}
          <div className="flex w-full" style={{ gap: '46px' }}>
            {/* Left column — 9 stacked white cards */}
            {/* Figma: VERTICAL, spacing=62, each card 200×86, cornerRadius≈20 */}
            <div className="flex flex-col" style={{ gap: '62px' }}>
              {/* [0] Sparko logo card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
              </div>
              {/* [1] Image card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
              </div>
              {/* [2] Brand design card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/icon-training.png" alt="Training" width={60} height={60} className="object-contain" />
              </div>
              {/* [3] Sparko logo card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
              </div>
              {/* [4] Image card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/icon-verified.png" alt="Verified" width={60} height={60} className="object-contain" />
              </div>
              {/* [5] Image card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/icon-diploma.png" alt="Diploma" width={60} height={60} className="object-contain" />
              </div>
              {/* [6] Sparko logo card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
              </div>
              {/* [7] Image card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/icon-rate.png" alt="Rate" width={60} height={60} className="object-contain" />
              </div>
              {/* [8] Image card */}
              <div
                className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                style={{ height: '86px', background: '#FFFFFF', border: '1px solid rgba(0,0,0,0.08)' }}
              >
                <Image src="/icon-tasks.png" alt="Tasks" width={60} height={60} className="object-contain" />
              </div>
            </div>

            {/* Right column — 3 person images with overlays */}
            {/* Figma: VERTICAL, spacing=44, each 418×408 */}
            {/* Group 0: Z12.jpg + overlay rgba(0,49,115) + logo badge */}
            {/* Group 1: Z10.jpg + overlay rgba(0,55,143) + logo badge */}
            {/* Group 2: Z11.jpg + overlay rgba(0,65,86) + logo badge */}
            <div className="flex flex-col flex-1" style={{ gap: '44px' }}>
              {/* Person 1 (Z12) */}
              <div
                className="relative w-full rounded-[24px] overflow-hidden"
                style={{ height: '408px' }}
              >
                <Image src="/Z11.jpg-1-218_4823.png" alt="Person" width={418} height={408} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'rgba(0, 49, 115, 0.3)' }} />
                {/* Logo badge overlay at bottom */}
                <div className="absolute bottom-[12px] right-[16px] flex items-center" style={{ gap: '4px' }}>
                  <div className="flex items-center justify-center rounded-[8px]" style={{ width: '65px', height: '27px', background: 'rgba(0,49,115,1)' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko" width={50} height={20} className="object-contain" />
                  </div>
                </div>
              </div>
              {/* Person 2 (Z10) */}
              <div
                className="relative w-full rounded-[24px] overflow-hidden"
                style={{ height: '413px' }}
              >
                <Image src="/Z11.jpg-1-218_4823.png" alt="Person" width={418} height={413} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'rgba(0, 55, 143, 0.3)' }} />
                <div className="absolute bottom-[12px] right-[16px] flex items-center" style={{ gap: '4px' }}>
                  <div className="flex items-center justify-center rounded-[8px]" style={{ width: '53px', height: '24px', background: 'rgba(0,55,143,1)' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko" width={40} height={18} className="object-contain" />
                  </div>
                </div>
              </div>
              {/* Person 3 (Z11) */}
              <div
                className="relative w-full rounded-[24px] overflow-hidden"
                style={{ height: '411px' }}
              >
                <Image src="/Z11.jpg-1-218_4823.png" alt="Person" width={418} height={411} className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: 'rgba(0, 65, 86, 0.3)' }} />
                <div className="absolute bottom-[12px] right-[16px] flex items-center" style={{ gap: '4px' }}>
                  <div className="flex items-center justify-center rounded-[8px]" style={{ width: '64px', height: '29px', background: 'rgba(0,65,86,1)' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko" width={50} height={20} className="object-contain" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
