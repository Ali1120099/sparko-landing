'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 2: "من تجربة محلية … إلى أثر عالمي"
// Figma: 818×1669px, gradient bg (radial: dark edges)
// Content: white background card, heading fontSize=40 wt=700
// Timeline: image K6 (2015), Line divider, "2026", quote text, orange Sparko card + phone mockup

interface WatchModal2Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WatchModal2({ isOpen, onClose }: WatchModal2Props) {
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
          background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 6%, rgba(3,9,20,0) 20%, rgba(3,9,20,1) 95%)',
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
            <path d="M4 4L16 16M16 4L4 16" />
          </svg>
        </button>

        {/* Blue glow line */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px]"
          style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
        />

        {/* Content container — white background */}
        <div
          className="relative rounded-[24px] flex flex-col items-center py-[44px] px-[44px]"
          style={{
            background: 'rgba(255, 255, 255, 1)',
            gap: '44px',
          }}
        >
          {/* Heading */}
          <h2
            className="font-ibm-plex font-bold text-center"
            style={{ fontSize: '40px', lineHeight: '48px', color: '#2B2D2F' }}
          >
            {t('" من تجربة محلية … إلى أثر عالمي "', '" From a local experience… to a global impact "')}
          </h2>

          {/* Timeline content */}
          <div className="flex flex-col w-full items-center" style={{ gap: '48px' }}>
            {/* 2015 — Image */}
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              <div
                className="rounded-[24px] overflow-hidden"
                style={{ width: '669px', maxWidth: '100%', height: '177px', background: 'rgba(255,255,255,1)' }}
              >
                <Image
                  src="/modal2-k6.png"
                  alt="2015"
                  width={669}
                  height={177}
                  className="w-full h-full object-cover"
                  onError={() => {}}
                />
              </div>
              <p className="font-ibm-plex font-bold" style={{ fontSize: '40px', lineHeight: '48px', color: '#FF5500' }}>
                2015
              </p>
            </div>

            {/* Vertical line divider */}
            <div className="w-[2px] h-[200px]" style={{ background: 'rgba(0, 0, 0, 0.15)' }} />

            {/* 2026 */}
            <p className="font-ibm-plex font-bold" style={{ fontSize: '40px', lineHeight: '48px', color: '#2B2D2F' }}>
              2026
            </p>

            {/* Quote text */}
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
            <div className="flex w-full" style={{ gap: '12px' }}>
              {/* Orange Sparko card */}
              <div
                className="flex-1 rounded-[24px] flex flex-col items-center justify-center py-[36px]"
                style={{ background: '#FF5500' }}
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
