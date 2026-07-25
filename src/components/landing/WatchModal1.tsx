'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 1: "ما هي تجربة واحدة … تجارب حقيقية تتكرر كل يوم"
// Figma: 818×1669px, gradient bg (radial: dark edges, slight white center glow)
// Content: white background card (cornerRadius=24), heading fontSize=40 wt=700
// Two columns: left (9 stacked white cards, 200×86 each, cornerRadius≈20) + right (3 person images, 418×408 each)

const leftItems = [
  { type: 'logo', label: 'شعار 1' },
  { type: 'image', src: '/modal1-img1.png', label: 'صورة 1' },
  { type: 'brand', label: 'علامة تجارية' },
  { type: 'logo', label: 'شعار 2' },
  { type: 'image', src: '/modal1-img2.png', label: 'صورة 2' },
  { type: 'image', src: '/modal1-img3.png', label: 'صورة 3' },
  { type: 'logo', label: 'شعار 3' },
  { type: 'image', src: '/modal1-img4.png', label: 'صورة 4' },
  { type: 'image', src: '/modal1-img5.png', label: 'صورة 5' },
];

const rightItems = [
  { src: '/modal1-person1.png', overlayColor: 'rgba(0,49,115,0.8)', name: 'Z12' },
  { src: '/modal1-person2.png', overlayColor: 'rgba(0,55,143,0.8)', name: 'Z10' },
  { src: '/modal1-person3.png', overlayColor: 'rgba(0,65,86,0.8)', name: 'Z11' },
];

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
          <svg width="20" height="20" viewBox="0 0 20 20" fill="white">
            <path d="M4 4L16 16M16 4L4 16" stroke="white" strokeWidth="2" strokeLinecap="round" />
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
            {t('ما هي تجربة واحدة …\nتجارب حقيقية تتكرر كل يوم', 'What is one experience…\nReal experiences that repeat every day')}
          </h2>

          {/* Two columns: left (9 cards) + right (3 person images) */}
          <div className="flex w-full" style={{ gap: '46px' }}>
            {/* Left column — 9 stacked white cards */}
            <div className="flex flex-col" style={{ gap: '62px' }}>
              {leftItems.map((item, index) => (
                <div
                  key={index}
                  className="w-[200px] rounded-[20px] overflow-hidden flex items-center justify-center"
                  style={{
                    height: '86px',
                    background: 'rgba(255, 255, 255, 1)',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                  }}
                >
                  {item.type === 'image' ? (
                    <Image
                      src={item.src || '/placeholder.png'}
                      alt={item.label}
                      width={200}
                      height={86}
                      className="w-full h-full object-contain"
                      onError={() => {}}
                    />
                  ) : (
                    <Image
                      src="/logo.png"
                      alt="Sparko"
                      width={120}
                      height={50}
                      className="object-contain"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Right column — 3 person images with overlays */}
            <div className="flex flex-col flex-1" style={{ gap: '44px' }}>
              {rightItems.map((item, index) => (
                <div
                  key={index}
                  className="relative w-full rounded-[24px] overflow-hidden"
                  style={{ height: '408px' }}
                >
                  <Image
                    src={item.src || '/placeholder-person.png'}
                    alt={item.name}
                    width={418}
                    height={408}
                    className="w-full h-full object-cover"
                    onError={() => {}}
                  />
                  {/* Colored overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: item.overlayColor, opacity: 0.3 }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
