'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Modal 1: "ما هي تجربة واحدة … تجارب حقيقية تتكرر كل يوم"
// Figma node: 218:4469, dimensions 818×1669
//
// Structure (from Figma JSON):
// - Root: FRAME, VERTICAL, spacing=44, padding L=22 R=22 T=44 B=44
//   - Gradient rect overlays (radial, low opacity) - decorative
//   - Content container "Co" (218:4474): 771×1578, VERTICAL, spacing=44
//     padding=44, cornerRadius=24, fill=#ffffff (white)
//     - Heading (218:4475): fontSize=40, wt=700, lh=64px, color=#FF5500
//       text: "ما هي تجربة واحدة …\r\nتجارب حقيقية تتكرر كل يوم"
//     - Two-column layout (218:4476): HORIZONTAL, spacing=46, 683×1318
//       - Left column (218:4477): 248×1318, HORIZONTAL, padding=24
//         cornerRadius=24, fill=GRADIENT_RADIAL navy (#2a4373 → #051230)
//         Inner cards container (218:4478): 200×1270, VERTICAL, spacing=62
//         9 cards: each 200×86, cornerRadius≈20, fill=white, padding≈10
//         Cards 0,3,6: Sparko SVG logo (purple #6C5CE6)
//         Card 1: image 11 (Alrajhi Bank logo)
//         Card 2: composite SVG brand logo (Riyadh Bank)
//         Card 4: image 12 (Dallah Albaraka)
//         Card 5: image 13 (green emblem)
//         Card 7: image 14 (university logo)
//         Card 8: image 15 (seal/emblem)
//       - Right column (218:4695): 418×1317, VERTICAL, spacing=44
//         Person 0 (218:4696): 418×408, Z12.jpg, badge #003073
//         Person 1 (218:4759): 418×413, Z10.jpg, badge #00378F
//         Person 2 (218:4822): 418×411, Z11.jpg, badge #004156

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
        className="relative max-w-[818px] w-[90vw] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(180deg, #273B65 0%, #182B52 100%)',
          border: '1.5px solid rgba(255, 255, 255, 0.4)',
          borderRadius: '24px',
          padding: '44px 22px 44px 22px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* Close button — positioned in the outer modal border area */}
        <button
          onClick={onClose}
          className="absolute top-[12px] z-10 w-[36px] h-[36px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          style={{
            left: lang === 'ar' ? '8px' : 'auto',
            right: lang === 'ar' ? 'auto' : '8px',
          }}
          aria-label={t('إغلاق', 'Close')}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            <path d="M4 4L12 12M12 4L4 12" />
          </svg>
        </button>

        {/* Decorative gradient overlays (from Figma) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: '24px',
            background: 'radial-gradient(circle at 50% 30%, rgba(43, 67, 115, 0.1) 0%, rgba(5, 18, 48, 0.1) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            borderRadius: '24px',
            background: 'radial-gradient(circle at 70% 70%, rgba(43, 67, 115, 0.1) 0%, rgba(5, 18, 48, 0.1) 100%)',
          }}
        />

        {/* Content container — white background */}
        {/* Figma: VERTICAL, center, spacing=44, padding=44, cornerRadius=24, fill=white */}
        <div
          className="relative flex flex-col items-center"
          style={{
            background: 'rgba(255, 255, 255, 1)',
            padding: '44px',
            borderRadius: '24px',
            gap: '44px',
          }}
        >
          {/* Heading */}
          {/* Figma: fontSize=40, wt=700, lh=64px, color=#FF5500 (orange!) */}
          <h2
            className="font-ibm-plex font-bold text-center whitespace-pre-line"
            style={{ fontSize: '40px', lineHeight: '64px', color: '#FF5500' }}
          >
            {t('ما هي تجربة واحدة …\nتجارب حقيقية تتكرر كل يوم', 'What is one experience…\nReal experiences that repeat every day')}
          </h2>

          {/* Two columns: left (9 cards in dark container) + right (3 person images) */}
          {/* Figma: HORIZONTAL, spacing=46 */}
          <div className="flex w-full" style={{ gap: '46px' }}>
            {/* Left column — dark gradient container with white cards */}
            {/* Figma: 248×1318, padding=24, cornerRadius=24, gradient bg */}
            <div
              className="flex items-center justify-center"
              style={{
                width: '248px',
                padding: '24px',
                borderRadius: '24px',
                background: 'radial-gradient(circle at 50% 50%, #2a4373 0%, #051230 100%)',
              }}
            >
              {/* Inner cards container — VERTICAL, spacing=62 */}
              <div className="flex flex-col" style={{ gap: '62px' }}>
                {/* Card 0 — Sparko logo (purple vectors) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>

                {/* Card 1 — image 11 (Alrajhi Bank logo) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/modal1-card1-alrajhi.jpeg" alt="Alrajhi Bank" width={175} height={63} className="object-contain" />
                </div>

                {/* Card 2 — composite SVG brand logo (Riyadh Bank) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/icon-verified.png" alt="Brand" width={60} height={60} className="object-contain" />
                </div>

                {/* Card 3 — Sparko logo (same as card 0) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>

                {/* Card 4 — image 12 (Dallah Albaraka) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/modal1-card4-dallah.jpeg" alt="Dallah Albaraka" width={83} height={56} className="object-contain" />
                </div>

                {/* Card 5 — image 13 (green emblem) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/modal1-card5-green.jpeg" alt="Emblem" width={54} height={66} className="object-contain" />
                </div>

                {/* Card 6 — Sparko logo (same as cards 0 & 3) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/logo.png" alt="Sparko" width={120} height={50} className="object-contain" />
                </div>

                {/* Card 7 — image 14 (Imam Abdulrahman Bin Faisal University) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }
                }>
                  <Image src="/modal1-card7-university.jpeg" alt="University" width={148} height={68} className="object-contain" />
                </div>

                {/* Card 8 — image 15 (seal/emblem) */}
                <div
                  className="flex items-center justify-center overflow-hidden"
                  style={{
                    width: '200px',
                    height: '86px',
                    borderRadius: '20px',
                    background: '#FFFFFF',
                  }}
                >
                  <Image src="/modal1-card8-seal.jpeg" alt="Seal" width={71} height={66} className="object-contain" />
                </div>
              </div>
            </div>

            {/* Right column — 3 person image groups */}
            {/* Figma: 418×1317, VERTICAL, spacing=44 */}
            <div className="flex flex-col" style={{ width: '418px', gap: '44px' }}>
              {/* Person Group 0 — Z12.jpg, badge #003073 */}
              <div
                className="relative w-full overflow-hidden"
                style={{ height: '408px', borderRadius: '0px' }}
              >
                <Image src="/modal1-person1-Z12.jpeg" alt="Person" width={418} height={408} className="w-full h-full object-cover" />
                {/* Badge overlay */}
                <div
                  className="absolute bottom-[8px] right-[12px] flex items-center justify-center"
                  style={{
                    width: '65px',
                    height: '27px',
                    borderRadius: '8px',
                    background: '#003073',
                  }}
                >
                  <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
                </div>
              </div>

              {/* Person Group 1 — Z10.jpg, badge #00378F */}
              <div
                className="relative w-full overflow-hidden"
                style={{ height: '413px', borderRadius: '0px' }}
              >
                <Image src="/modal1-person2-Z10.jpeg" alt="Person" width={418} height={413} className="w-full h-full object-cover" />
                {/* Badge overlay */}
                <div
                  className="absolute bottom-[8px] right-[12px] flex items-center justify-center"
                  style={{
                    width: '65px',
                    height: '27px',
                    borderRadius: '8px',
                    background: '#00378F',
                  }}
                >
                  <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
                </div>
              </div>

              {/* Person Group 2 — Z11.jpg, badge #004156 */}
              <div
                className="relative w-full overflow-hidden"
                style={{ height: '411px', borderRadius: '0px' }}
              >
                <Image src="/Z11.jpg-1-218_4823.png" alt="Person" width={418} height={411} className="w-full h-full object-cover" />
                {/* Badge overlay */}
                <div
                  className="absolute bottom-[8px] right-[12px] flex items-center justify-center"
                  style={{
                    width: '65px',
                    height: '27px',
                    borderRadius: '8px',
                    background: '#004156',
                  }}
                >
                  <Image src="/sparko-logo-white.png" alt="Sparko badge" width={48} height={18} className="object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
