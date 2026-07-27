'use client';

import { useLang } from '@/context/LanguageContext';

export default function QuoteSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[45px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        {/* Figma: 334:191 — Background+Border+Shadow */}
        {/* HORIZONTAL, CENTER-CENTER, padding: 48/48/44/44, cornerRadius=24 */}
        {/* fill: radial-gradient(#21355A → #0C1B3A) */}
        {/* stroke: rgba(255,255,255,0.12), strokeWeight=1.5, INSIDE */}
        {/* shadow: rgba(0,0,0,0.25) offset(0,25) radius=50 spread=-12 */}
        <div
          className="rounded-[24px] overflow-hidden relative flex items-center justify-center"
          style={{
            background: 'radial-gradient(circle at center, #21345A 0%, #0C1B3A 100%)',
            border: '1.5px solid rgba(255, 254, 254, 0.4)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '44px 48px',
          }}
        >
          {/* Decorative gradient overlay — Figma: 334:192 */}
          {/* Radial, white→transparent, opacity 10% */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%)',
            }}
          />

          {/* Decorative vignette overlay — Figma: 334:195 */}
          {/* Radial, rgba(3,9,20,0)→rgba(3,9,20,1) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(3,9,20,0) 20%, rgba(3,9,20,0.8) 95%)',
            }}
          />

          {/* Blue glow line at bottom — Figma: 334:193 (visible=false, decorative) */}
          {/* Kept for visual consistency with other sections */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px] pointer-events-none"
            style={{
              borderTop: '1px solid rgba(43, 127, 255, 0.7)',
              filter: 'blur(10px)',
            }}
          />

          {/* BILINGUAL: PRIMARY (page language) + SECONDARY (other language) */}
          {/* Figma: AR node 334:198 + EN node 334:200 — both visible simultaneously */}
          {/* z-10 so vignette overlay doesn't darken text */}
          <div className="relative z-10 flex flex-col items-center text-center" style={{ gap: '24px' }}>
            {/* Line 1 — BILINGUAL */}
            {/* PRIMARY: fontSize=36, wt=500, white */}
            {/* SECONDARY: fontSize=20, wt=400, white */}
            <div className="flex flex-col items-center" style={{ gap: '8px' }}>
              <p
                className="font-ibm-plex text-[36px] font-medium text-white"
                style={{ lineHeight: '48px', textAlign: 'center' }}
              >
                {lang === 'ar' ? 'إذا كنت تبحث عن تدريب ، هذا مو مكان تدريب … !' : "If you're looking for training, this isn't a training place…!"}
              </p>
              <p
                className="font-ibm-plex text-[20px] font-normal text-white"
                style={{ lineHeight: '24px', textAlign: 'center' }}
              >
                {lang === 'ar' ? "If you're looking for training, this isn't a training place…!" : 'إذا كنت تبحث عن تدريب ، هذا مو مكان تدريب … !'}
              </p>
            </div>

            {/* Line 2 — BILINGUAL */}
            {/* PRIMARY: fontSize=56, wt=700, #FF5500 */}
            {/* SECONDARY: fontSize=20, wt=400, white */}
            <div className="flex flex-col items-center" style={{ gap: '8px' }}>
              <p
                className="font-ibm-plex text-[56px] font-bold"
                style={{ lineHeight: '80px', textAlign: 'center', color: '#FF5500' }}
              >
                {lang === 'ar' ? 'هذا مكان " يصنع نتيجتك "' : 'This is a place that " makes your result "'}
              </p>
              <p
                className="font-ibm-plex text-[20px] font-normal text-white"
                style={{ lineHeight: '24px', textAlign: 'center' }}
              >
                {lang === 'ar' ? 'This is a place that " makes your result "' : 'هذا مكان " يصنع نتيجتك "'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
