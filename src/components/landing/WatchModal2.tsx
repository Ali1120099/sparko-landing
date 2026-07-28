'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 2: "من تجربة محلية … إلى أثر عالمي"
// Figma node 218:4947: 818×1669, gradient outer bg, white content card
// Inner dark area (218:4954): radial-gradient, padding=24, spacing=48
// Year texts: WHITE, fontSize=40, wt=700, lh=48px
// Quote text: WHITE, fontSize=32, wt=600, lh=48px
// Dashed line: white, 4px, dash pattern [8,8], height 200px, + arrow triangle
// Orange card + phone: phone overlaps orange card, full iPhone mockup with illustration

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
      {/* Outer modal frame — Figma: 818×1669, gradient bg */}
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
        {/* Close button — Figma story style: 80×80, black bg, orange border, blue shadow */}
        <button
          onClick={onClose}
          className="absolute z-10 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          style={{
            top: '16px',
            left: isRTL ? '16px' : 'auto',
            right: isRTL ? 'auto' : '16px',
            width: '80px', height: '80px', borderRadius: '50%',
            background: '#000000', border: '3px solid rgba(255, 85, 0, 0.8)',
            boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
          }}
          aria-label={t('إغلاق', 'Close')}
        >
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 8L22 22M22 8L8 22" />
          </svg>
        </button>

        {/* Content container — white bg, padding=44, spacing=44 */}
        <div
          className="relative flex flex-col items-center"
          style={{
            background: '#FFFFFF',
            padding: '44px',
            borderRadius: '24px',
            gap: '44px',
          }}
        >
          {/* Heading — Figma: fontSize=40, wt=700, lh=58px, color=#FF5500 (same in both RTL and LTR) */}
          <h2
            className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-center`}
            style={{
              fontSize: '40px',
              fontWeight: 700,
              lineHeight: '58px',
              color: '#FF5500',
            }}
          >
            {t('" من تجربة محلية … إلى أثر عالمي "', '" From a local experience… to a global impact "')}
          </h2>

          {/* Inner dark content area — Figma: 730×1330, radial gradient, padding=24, spacing=48 */}
          <div
            className="flex flex-col items-center w-full rounded-[24px]"
            style={{
              background: 'radial-gradient(ellipse at 50% 30%, #3B5B8A 0%, #2A4373 35%, #162952 65%, #05122D 100%)',
              padding: '24px',
              gap: '48px',
              minHeight: '1100px',
            }}
          >
            {/* TOP SECTION: Tweet image + "2015" */}
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              {/* Tweet image wrapper — thick white border (12px padding), cornerRadius=24 */}
              <div
                className="rounded-[24px] overflow-hidden"
                style={{
                  maxWidth: '100%',
                  background: '#FFFFFF',
                  padding: '12px',
                }}
              >
                {/* K6.jpg image — cornerRadius=24 */}
                <div className="rounded-[24px] overflow-hidden">
                  <Image
                    src="/K6.jpg-1-218_4957.png"
                    alt="Tweet comment 2015"
                    width={645}
                    height={153}
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* "2015" text — WHITE, fontSize=40, wt=700, lh=48px */}
              <p
                className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} font-bold text-center`}
                style={{ fontSize: '40px', lineHeight: '48px', color: '#FFFFFF' }}
              >
                2015
              </p>
            </div>

            {/* Dashed vertical line + arrow — white, 4px, dash [8,8] */}
            <div className="flex flex-col items-center">
              {/* Dashed line */}
              <div
                style={{
                  width: '4px',
                  height: '200px',
                  background: 'repeating-linear-gradient(to bottom, #FFFFFF 0px, #FFFFFF 8px, transparent 8px, transparent 16px)',
                }}
              />
              {/* Downward arrow triangle */}
              <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                <path d="M6 8L0 0H12L6 8Z" fill="#FFFFFF" />
              </svg>
            </div>

            {/* "2026" text — WHITE, fontSize=40, wt=700, lh=48px */}
            <p
              className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} font-bold text-center`}
              style={{ fontSize: '40px', lineHeight: '48px', color: '#FFFFFF' }}
            >
              2026
            </p>

            {/* Quote text — WHITE, fontSize=32, wt=600, lh=48px */}
            <p
              className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-center`}
              style={{ fontSize: '32px', lineHeight: '48px', color: '#FFFFFF', fontWeight: 600 }}
            >
              {t(
                'بثقة عملائنا في رؤيتنا ، فعلناها بفخر',
                "With our clients' confidence in our vision, we proudly made it happen"
              )}
            </p>

            {/* Orange Sparko card + Phone mockup
                Figma positioning: phone 50px from side, 94px from top, extends 66px below orange
                Logo 242px from left (91px right of center), 112px from top */}
            <div className="relative w-full">
              {/* Orange Sparko card */}
              <div
                className="rounded-[24px] flex items-center"
                style={{
                  background: '#FF5500',
                  padding: '60px 24px',
                  minHeight: '375px',
                  justifyContent: isRTL ? 'flex-start' : 'flex-end',
                  ...(isRTL ? { paddingLeft: '120px' } : { paddingRight: '120px' }),
                }}
              >
                {/* Sparko logo — pushed away from phone side */}
                <Image
                  src="/sparko-logo-white.png"
                  alt="Sparko"
                  width={342}
                  height={162}
                  className="object-contain"
                  style={{ maxWidth: '100%', height: 'auto' }}
                />
              </div>

              {/* Phone mockup — closer to center, lower position
                  Figma: 50px from side edge, extends 66px below orange bottom
                  RTL: phone on LEFT; LTR: phone on RIGHT */}
              <div
                className="absolute"
                style={{
                  width: '200px',
                  ...(isRTL
                    ? { left: '80px', bottom: '-66px' }
                    : { right: '80px', bottom: '-66px' }),
                  filter: 'drop-shadow(0 4px 80px rgba(0, 0, 0, 0.4))',
                  zIndex: 10,
                }}
              >
                <Image
                  src="/phone-mockup-figma.png"
                  alt="Sparko App"
                  width={200}
                  height={407}
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
