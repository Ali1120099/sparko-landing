'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

interface WatchModal1Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function WatchModal1({ isOpen, onClose }: WatchModal1Props) {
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
        className="relative max-w-[818px] w-[90vw] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273C65 0%, #182B51 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '44px 22px 44px 22px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* Close button — Figma story style: 80×80, black bg, orange border, blue shadow */}
        <button
          onClick={onClose}
          className="absolute z-10 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
          style={{
            top: '12px',
            left: isRTL ? '8px' : 'auto',
            right: isRTL ? 'auto' : '8px',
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

        {/* Decorative gradient overlays */}
        <div className="absolute inset-0 pointer-events-none" style={{ borderRadius: '24px', background: 'radial-gradient(circle at 50% 30%, rgba(43, 67, 115, 0.1) 0%, rgba(5, 18, 48, 0.1) 100%)' }} />
        <div className="absolute inset-0 pointer-events-none" style={{ borderRadius: '24px', background: 'radial-gradient(circle at 70% 70%, rgba(43, 67, 115, 0.1) 0%, rgba(5, 18, 48, 0.1) 100%)' }} />

        {/* Content container — white background */}
        <div
          className="relative flex flex-col items-center"
          style={{ background: 'rgba(255, 255, 255, 1)', padding: '44px', borderRadius: '24px', gap: '44px' }}
        >
          {/* Heading — fontSize=40, wt=700, lh=64px, color=#FF5500 */}
          <h2
            className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} font-bold text-center whitespace-pre-line`}
            style={{ fontSize: '40px', lineHeight: '64px', color: '#FF5500' }}
          >
            {t('ما هي تجربة واحدة …\nتجارب حقيقية تتكرر كل يوم', 'What is one experience…\nReal experiences that repeat every day')}
          </h2>

          {/* Two columns — reversed direction based on language */}
          {/* Fix 1: RTL = logos on right, photos on left; LTR = logos on left, photos on right */}
          <div className="flex w-full" style={{ gap: '46px', flexDirection: isRTL ? 'row-reverse' : 'row' }}>
            {/* Logos column — dark gradient container with white cards */}
            <div
              className="flex items-center justify-center"
              style={{ width: '248px', padding: '24px', borderRadius: '24px', background: 'radial-gradient(circle at 50% 50%, #2B4373 0%, #05122D 100%)' }}
            >
              <div className="flex flex-col" style={{ gap: '62px' }}>
                {/* Card 0 — Sparko logo */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>
                {/* Card 1 — Alrajhi Bank logo */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/modal1-card1-alrajhi.png" alt="Alrajhi Bank" width={175} height={63} className="object-contain" />
                </div>
                {/* Card 2 — composite brand logo */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/icon-verified.png" alt="Brand" width={60} height={60} className="object-contain" />
                </div>
                {/* Card 3 — Sparko logo */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>
                {/* Card 4 — Dallah Albaraka */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/modal1-card4-dallah.png" alt="Dallah Albaraka" width={83} height={56} className="object-contain" />
                </div>
                {/* Card 5 — green emblem */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/modal1-card5-green.png" alt="Emblem" width={54} height={66} className="object-contain" />
                </div>
                {/* Card 6 — Sparko logo */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>
                {/* Card 7 — Imam Abdulrahman Bin Faisal University */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/modal1-card7-university.png" alt="University" width={148} height={68} className="object-contain" />
                </div>
                {/* Card 8 — seal/emblem */}
                <div className="flex items-center justify-center overflow-hidden" style={{ width: '200px', height: '86px', borderRadius: '20px', background: '#FFFFFF' }}>
                  <Image src="/modal1-card8-seal.png" alt="Seal" width={71} height={66} className="object-contain" />
                </div>
              </div>
            </div>

            {/* Photos column — 3 person image groups */}
            <div className="flex flex-col flex-1" style={{ gap: '44px' }}>
              {/* Person Group 0 — Z12.jpg, badge #003073 */}
              <div className="relative w-full overflow-hidden" style={{ height: '408px', borderRadius: '12px' }}>
                <Image src="/modal1-person1-Z12.jpeg" alt="Person" width={418} height={408} className="w-full h-full object-cover" />
                <div className="absolute bottom-[8px]" style={{ right: isRTL ? '12px' : 'auto', left: isRTL ? 'auto' : '12px' }} >
                  <div className="flex items-center justify-center" style={{ width: '65px', height: '27px', borderRadius: '6px', background: '#003073' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
                  </div>
                </div>
              </div>
              {/* Person Group 1 — Z10.jpg, badge #00378F */}
              <div className="relative w-full overflow-hidden" style={{ height: '413px', borderRadius: '12px' }}>
                <Image src="/modal1-person2-Z10.jpeg" alt="Person" width={418} height={413} className="w-full h-full object-cover" />
                <div className="absolute bottom-[8px]" style={{ right: isRTL ? '12px' : 'auto', left: isRTL ? 'auto' : '12px' }}>
                  <div className="flex items-center justify-center" style={{ width: '65px', height: '27px', borderRadius: '6px', background: '#00378F' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
                  </div>
                </div>
              </div>
              {/* Person Group 2 — Z11.jpg, badge #004156 */}
              <div className="relative w-full overflow-hidden" style={{ height: '411px', borderRadius: '12px' }}>
                <Image src="/modal1-person3-Z11-new.jpeg" alt="Person" width={418} height={411} className="w-full h-full object-cover" />
                <div className="absolute bottom-[8px]" style={{ right: isRTL ? '12px' : 'auto', left: isRTL ? 'auto' : '12px' }}>
                  <div className="flex items-center justify-center" style={{ width: '65px', height: '27px', borderRadius: '6px', background: '#004156' }}>
                    <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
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
