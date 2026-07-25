'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 2: "من تجربة محلية … إلى أثر عالمي" / "From a local experience… to a global impact"
// Figma node 218:4947: 818×1669, gradient bg, white content card
// Inner dark area (218:4954): radial-gradient #2A4373→#05122D, padding=24, spacing=48
// Year texts: WHITE (not orange!), fontSize=40, wt=700, lh=48px
// Quote text: WHITE, fontSize=32, wt=600, lh=48px
// Dashed line: white 4px stroke, dash [8,8], height 200px
// Orange card: #FF5500, padding 125px top/bottom, cornerRadius 24
// Phone mockup: 171×347, overlapping orange card

interface WatchModal2Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WatchModal2({ isOpen, onClose }: WatchModal2Props) {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';

  // Lock body scroll when modal is open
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
      {/* Outer modal frame — Figma: 818×1669, gradient bg, padding 22px H / 44px V */}
      <div
        className="relative max-w-[818px] w-[90vw] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273C65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '44px 22px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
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

        {/* Content container — Figma "ِAlone" frame: 771×1578, white bg, padding=44, spacing=44 */}
        <div
          className="relative flex flex-col items-center"
          style={{
            background: 'rgba(255, 255, 255, 1)',
            padding: '44px',
            borderRadius: '24px',
            gap: '44px',
          }}
        >
          {/* Heading — Figma: fontSize=40, wt=700, lh=58px, color=#FF5500
              Arabic override: fontSize=40, lh=58px; English override: fontSize=32, lh=58px */}
          <h2
            className="font-ibm-plex font-bold text-center"
            style={{
              fontSize: isRTL ? '40px' : '32px',
              lineHeight: '58px',
              color: '#FF5500',
            }}
          >
            {t('" من تجربة محلية … إلى أثر عالمي "', '" From a local experience… to a global impact "')}
          </h2>

          {/* Inner dark content area — Figma Frame 2121453307: 730×1330
              Radial gradient #2A4373 → #05122D, padding=24, spacing=48, cornerRadius=24
              Using more pronounced gradient for visibility */}
          <div
            className="flex flex-col items-center w-full rounded-[24px]"
            style={{
              background: 'radial-gradient(ellipse at 50% 30%, #3B5B8A 0%, #2A4373 40%, #162952 70%, #05122D 100%)',
              padding: '24px',
              gap: '48px',
            }}
          >
            {/* TOP SECTION: Tweet image + "2015" — Figma Frame 2121453304: 669×237 */}
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              {/* Tweet image wrapper — Figma: 669×177, white bg, padding=12, cornerRadius=24 */}
              <div
                className="rounded-[24px] overflow-hidden"
                style={{
                  width: '669px',
                  maxWidth: '100%',
                  background: '#FFFFFF',
                  padding: '12px',
                }}
              >
                {/* K6.jpg image — Figma: 645×153, cornerRadius=24 */}
                <div className="rounded-[24px] overflow-hidden">
                  <Image
                    src="/K6.jpg-1-218_4957.png"
                    alt="Tweet comment 2015"
                    width={645}
                    height={153}
                    className="w-full object-cover"
                    style={{ borderRadius: '24px' }}
                  />
                </div>
              </div>

              {/* "2015" text — Figma: fontSize=40, wt=700, lh=48px, color=WHITE */}
              <p
                className="font-ibm-plex font-bold text-center"
                style={{ fontSize: '40px', lineHeight: '48px', color: '#FFFFFF' }}
              >
                2015
              </p>
            </div>

            {/* Dashed vertical line — Figma Line 7: white 4px stroke, dashes [8,8], height 200px
                Using repeating-linear-gradient for exact 8px/8px dash pattern */}
            <div
              style={{
                width: '4px',
                height: '200px',
                background: 'repeating-linear-gradient(to bottom, #FFFFFF 0px, #FFFFFF 8px, transparent 8px, transparent 16px)',
              }
              }
            />

            {/* "2026" text — Figma: fontSize=40, wt=700, lh=48px, color=WHITE */}
            <p
              className="font-ibm-plex font-bold text-center"
              style={{ fontSize: '40px', lineHeight: '48px', color: '#FFFFFF' }}
            >
              2026
            </p>

            {/* Quote text — Figma: fontSize=32, wt=600 (SemiBold), lh=48px, color=WHITE */}
            <p
              className="font-ibm-plex text-center"
              style={{ fontSize: '32px', lineHeight: '48px', color: '#FFFFFF', fontWeight: 600 }}
            >
              {t(
                'بثقة عملائنا في رؤيتنا ، فعلناها بفخر',
                "With our clients' confidence in our vision, we proudly made it happen"
              )}
            </p>

            {/* Orange card + Phone mockup section — Figma Frame 2121453305: 645×375 */}
            <div className="relative w-full" style={{ maxWidth: '645px' }}>
              {/* Orange container — Figma: bg=#FF5500, padding 125px top/bottom, cornerRadius=24 */}
              <div
                className="rounded-[24px] flex flex-col items-center justify-center"
                style={{
                  background: '#FF5500',
                  padding: '125px 24px',
                }}
              >
                {/* Sparko logo — Figma: purple vectors #6C5CE8, 342×162.
                    Using white logo on orange background for better visibility */}
                <Image
                  src="/sparko-logo-white.png"
                  alt="Sparko"
                  width={342}
                  height={162}
                  className="object-contain"
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              </div>

              {/* Phone mockup — Figma: 171×347, overlapping orange card
                  RTL: phone on right side; LTR: phone on left side */}
              <div
                className="absolute"
                style={{
                  width: '171px',
                  height: '347px',
                  ...(isRTL
                    ? { right: '-20px', top: '-125px' }
                    : { left: '-20px', top: '-125px' }),
                  filter: 'drop-shadow(0 4px 80px rgba(0, 0, 0, 0.4))',
                  zIndex: 10,
                }}
              >
                <Image
                  src="/phone-mockup.png"
                  alt="Sparko App"
                  width={171}
                  height={347}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
