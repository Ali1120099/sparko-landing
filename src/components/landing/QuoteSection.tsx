'use client';

import { useLang } from '@/context/LanguageContext';

export default function QuoteSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[60px] overflow-hidden">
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
            height: '323px',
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

          {/* Figma: Frame 334:197 — VERTICAL, itemSpacing=24, CENTER-CENTER */}
          {/* 3 TEXT nodes: 2 PRIMARY (page language) + 1 SECONDARY (other language block) */}
          {/* PRIMARY line 1: fontSize=36, wt=500, white, CENTER (334:198) */}
          {/* PRIMARY line 2: fontSize=56, wt=700, #FF5500, CENTER (334:199) */}
          {/* SECONDARY block: fontSize=20, wt=400, white, CENTER, ls=0.16 (334:200) */}
          {/* EN block contains BOTH translations: "If you're looking... \u2028 This is a place..." */}
          {/* AR block contains BOTH translations: "إذا كنت تبحث... \n هذا مكان يصنع..." */}
          {/* z-10 so vignette overlay doesn't darken text */}
          <div className="relative z-10 flex flex-col items-center text-center" style={{ gap: '24px' }}>
            {/* PRIMARY Line 1 — Figma 334:198 */}
            {/* fontSize=36, wt=500, white, textAlign=CENTER */}
            <p
              className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[36px] font-medium text-white`}
              style={{ lineHeight: '48px', textAlign: 'center' }}
            >
              {lang === 'ar' ? <span className="font-ibm-plex">إذا كنت تبحث عن تدريب ، هذا مو مكان تدريب … !</span> : <span className="font-nunito-sans">If you\'re looking for training, this isn\'t a training place…!</span>}
            </p>

            {/* PRIMARY Line 2 — Figma 334:199 */}
            {/* fontSize=56, wt=700, #FF5500, textAlign=CENTER */}
            <p
              className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[56px] font-bold`}
              style={{ lineHeight: '80px', textAlign: 'center', color: '#FF5500' }}
            >
              {lang === 'ar' ? <span className="font-ibm-plex">هذا مكان " يصنع نتيجتك "</span> : <span className="font-nunito-sans">This is a place that " makes your result "</span>}
            </p>

            {/* SECONDARY block — Figma 334:200 */}
            {/* ONE text node with BOTH translations, fontSize=20, wt=400, white, ls=0.16 */}
            {/* \u2028 = LINE SEPARATOR → renders as line break */}
            {/* Arabic mode: EN translation block; English mode: AR translation block */}
            <p
              className={`${lang === 'ar' ? 'font-nunito-sans' : 'font-ibm-plex'} text-[20px] font-normal text-white`}
              style={{ lineHeight: '28px', textAlign: 'center', letterSpacing: '0.16px' }}
            >
              {lang === 'ar'
                ? <><span className="font-nunito-sans">"If you're looking for training, this isn't a training place…!"</span><br/><span className="font-nunito-sans">This is a place that " makes your result "</span></>
                : <><span className="font-ibm-plex">إذا كنت تبحث عن تدريب ، هذا مو مكان تدريب … !</span><br/><span className="font-ibm-plex">هذا مكان " يصنع نتيجتك "</span></>}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
