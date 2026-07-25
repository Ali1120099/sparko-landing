'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 2: "من تجربة محلية … إلى أثر عالمي"
// Figma: 818×1669, gradient bg, white card (cornerRadius=24, padding=44, VERTICAL spacing=44)
// Content: heading (fontSize=40, wt=700) + timeline content (VERTICAL spacing=48)
// Timeline: 2015 section (image K6 669×177, fontSize=40 orange) → Line divider → 2026 text → quote → orange Sparko card + phone

interface WatchModal2Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WatchModal2({ isOpen, onClose }: WatchModal2Props) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';

  // Fix 3: Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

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
            left: isRTL ? '16px' : 'auto',
            right: isRTL ? 'auto' : '16px',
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
          {/* Figma: TEXT fontSize=40, wt=700, lh=58px, color=#FF5500 (orange!) */}
          <h2
            className="font-ibm-plex font-bold text-center whitespace-pre-line"
            style={{ fontSize: '40px', lineHeight: '58px', color: '#FF5500' }}
          >
            {t('" من تجربة محلية … إلى أثر عالمي "', '" From a local experience… to a global impact "')}
          </h2>

          {/* Timeline content */}
          {/* Figma: VERTICAL, spacing=48, cornerRadius=24 */}
          <div className="flex flex-col w-full items-center rounded-[24px]" style={{ gap: '48px' }}>
            {/* 2015 section — Image K6 + "2015" */}
            {/* Figma: VERTICAL, spacing=12, image 669×177 in white frame cornerRadius=24 */}
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              <div
                className="rounded-[24px] overflow-hidden"
                style={{ width: '669px', maxWidth: '100%', background: '#FFFFFF' }}
              >
                <Image
                  src="/K6.jpg-1-218_4957.png"
                  alt="2015"
                  width={669}
                  height={177}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* "2015" text — Figma: fontSize=40, wt=700 */}
              <p className="font-ibm-plex font-bold" style={{ fontSize: '40px', lineHeight: '48px', color: '#FF5500' }}>
                2015
              </p>
            </div>

            {/* Vertical line divider — Figma: Line 7, height 200 */}
            <div className="w-[2px] h-[200px]" style={{ background: 'rgba(0, 0, 0, 0.15)' }} />

            {/* "2026" text — Figma: fontSize=40, wt=700 */}
            <p className="font-ibm-plex font-bold" style={{ fontSize: '40px', lineHeight: '48px', color: '#FF5500' }}>
              2026
            </p>

            {/* Quote text */}
            {/* Figma: fontSize=32, wt=700, lh=44, #2B2D2F */}
            <p
              className="font-ibm-plex font-bold text-center"
              style={{ fontSize: '32px', lineHeight: '44px', color: '#2B2D2F' }}
            >
              {t(
                'بثقة عملائنا في رؤيتنا ، فعلناها بفخر',
                "With our clients' confidence in our vision, we proudly made it happen"
              )}
            </p>

            {/* Orange Sparko card + Phone mockup */}
            {/* Fix 1: RTL = phone on left, card on right; LTR = card on left, phone on right */}
            <div className="flex w-full" style={{ gap: '12px', flexDirection: isRTL ? 'row-reverse' : 'row' }}>
              {/* Orange Sparko card */}
              {/* Figma: fill=rgb(255,85,0), VERTICAL, contains logo group */}
              <div
                className="flex-1 rounded-[24px] flex flex-col items-center justify-center"
                style={{ background: '#FF5500', padding: '36px 24px' }}
              >
                <Image
                  src="/logo.png"
                  alt="Sparko"
                  width={342}
                  height={162}
                  className="object-contain"
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              </div>

              {/* Phone mockup */}
              {/* Figma: ~171×347 with drop shadow */}
              <div className="flex-shrink-0" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}>
                <Image
                  src="/phone-mockup.png"
                  alt="Sparko App"
                  width={171}
                  height={347}
                  className="h-auto object-contain"
                  style={{ width: '171px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
