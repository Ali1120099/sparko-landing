'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

// Figma: Dark panel — 5 problem items
// Each: icon (80x80, white) + text (fontSize=20, wt600, white, lh=32)
// Container: VERTICAL, itemSpacing=20, padding L=24 R=24
// Strip: HORIZONTAL, itemSpacing=64, fill visible=false → NO background
const problemItems = [
  { icon: '/icon-close.png', ar: 'بدون نتيجة ملموسة', en: 'No tangible result' },
  { icon: '/icon-file.png', ar: 'بدون تقرير موثق', en: 'No documented report' },
  { icon: '/icon-aiming.png', ar: 'بدون متابعة فعالة', en: 'No effective follow-up' },
  { icon: '/icon-collaborate.png', ar: 'بدون تقييم حقيقي', en: 'No real evaluation' },
  { icon: '/icon-star.png', ar: 'بدون توجيه واضح', en: 'No clear guidance' },
];

// Figma: White panel — 6 feature cards
// Each card: VERTICAL, itemSpacing=20, padding=24, cornerRadius=24
// border: rgba(0,0,0,0.24)
// fills=[] → NO background (transparent, inherits white from parent)
// Icon: 80x80, original color (NOT inverted)
// AR text: fontSize=20, wt600, #2B2D2F, lh=32
// EN text: fontSize=18, wt600, #2B2D2F, lh=32
const featureItems = [
  { icon: '/icon-diploma.png', ar: 'توثيق تجربة احترافية', en: 'Professional Experience Documentation' },
  { icon: '/icon-verified.png', ar: 'تقرير مهني موثق', en: 'Verified Professional Report' },
  { icon: '/icon-user-follow.png', ar: 'اشراف ومتابعة', en: 'Supervision & Follow-up' },
  { icon: '/icon-rate.png', ar: 'تقييم أداء يومي', en: 'Daily Performance Evaluation' },
  { icon: '/icon-tasks.png', ar: 'تطبيق واقعي', en: 'Practical Tasks' },
  { icon: '/icon-training.png', ar: 'تدريب ميداني منظم', en: 'Structured Field Training' },
];

export default function ProblemsFeaturesSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[60px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        {/* ========== DARK BLUE TOP PANEL ========== */}
        {/* Figma: 180:5807 — Background+Border+Shadow */}
        {/* VERTICAL, CENTER-CENTER, padding=44, itemSpacing=44 */}
        {/* fill: linear-gradient(180deg, #273C65 → #182B51) */}
        {/* stroke: rgba(255,254,254,0.4), strokeWeight=1.5 */}
        {/* shadow: DROP_SHADOW(0,25,50,rgba(0,0,0,0.25)) */}
        {/* cornerRadius: 24px 24px 0 0 (top only) */}
        <div
          className="overflow-hidden relative"
          style={{
            background: 'linear-gradient(180deg, #273B65 0%, #182B51 100%)',
            border: '1.5px solid rgba(255, 254, 254, 0.4)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            borderRadius: '24px 24px 0 0',
            height: '384px',
          }}
        >
          {/* Figma: Container (180:5812) — VERTICAL, itemSpacing=44, CENTER */}
          <div className="flex flex-col items-center justify-center py-[44px] px-[44px]" style={{ gap: '44px' }}>
            {/* BILINGUAL: PRIMARY (page language) + SECONDARY (other language) */}
            {/* Figma: AR node 180:5814 + EN node 180:5815 — both visible simultaneously */}
            {/* PRIMARY: fontSize=40, wt=700, white */}
            {/* SECONDARY: fontSize=24, wt=400, white */}
            <div className="flex flex-col items-center" style={{ gap: '8px' }}>
              <h2 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[40px] font-bold text-white text-center`} style={{ lineHeight: '48px' }}>
                {lang === 'ar' ? <span className="font-ibm-plex">أغلب التجارب تمر بدون أثر</span> : <span className="font-nunito-sans">Most training experiences pass without impact</span>}
              </h2>
              <p className={`${lang === 'ar' ? 'font-nunito-sans' : 'font-ibm-plex'} text-[24px] font-normal text-white text-center`} style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>
                {lang === 'ar' ? <span className="font-nunito-sans">Most training experiences pass without impact</span> : <span className="font-ibm-plex">أغلب التجارب تمر بدون أثر</span>}
              </p>
            </div>

            {/* 5 Problem Icons Row */}
            {/* Figma: 180:5816 — HORIZONTAL, SPACE_BETWEEN */}
            {/* space-between auto-distributes to fit — no overflow */}
            <div className="flex items-center w-full" style={{ justifyContent: 'space-between' }}>
                {problemItems.map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="flex flex-col items-center justify-center" style={{ gap: '16px' }}>
                      <div className="w-[60px] h-[60px] flex items-center justify-center">
                        <Image src={item.icon} alt={lang === 'ar' ? item.ar : item.en} width={60} height={60} className="w-full h-full object-contain brightness-0 invert" />
                      </div>
                      <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-semibold text-white text-center`} style={{ lineHeight: '32px' }}>
                        {lang === 'ar' ? item.ar : item.en}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        {/* ========== WHITE BOTTOM PANEL ========== */}
        {/* Figma: 261:1733 — Background+Border+Shadow */}
        {/* VERTICAL, counter=CENTER, padding=44, itemSpacing=44 */}
        {/* fill: rgba(255,255,255,1) = WHITE */}
        {/* stroke: rgba(255,254,254,0.4), strokeWeight=1.5 */}
        {/* shadow: DROP_SHADOW(0,25,50,rgba(0,0,0,0.25)) */}
        {/* cornerRadius: 0 0 24px 24px (bottom only) */}
        <div
          className="bg-white relative overflow-hidden"
          style={{
            border: '1.5px solid rgba(255, 254, 254, 0.4)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            borderRadius: '0 0 24px 24px',
            height: '678px',
          }}
        >
          {/* Figma: Container — VERTICAL, itemSpacing=44, CENTER */}
          <div className="flex flex-col items-center py-[44px] px-[44px]" style={{ gap: '44px' }}>
            {/* BILINGUAL: PRIMARY (page language) + SECONDARY (other language) */}
            {/* Figma: AR node 261:1740 + EN node 261:1741 — both visible simultaneously */}
            {/* PRIMARY: fontSize=40, wt=700, #FF5500 */}
            {/* SECONDARY: fontSize=24, wt=400, #2B2D2F */}
            <div className="flex flex-col items-center" style={{ gap: '8px' }}>
              <h2 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[40px] font-bold text-sparko-orange text-center`} style={{ lineHeight: '48px' }}>
                {lang === 'ar' ? <span className="font-ibm-plex">هنا كل شيء محسوب</span> : <span className="font-nunito-sans">Here, everything is calculated</span>}
              </h2>
              <p className={`${lang === 'ar' ? 'font-nunito-sans' : 'font-ibm-plex'} text-[24px] font-normal text-[#2B2D2F] text-center`} style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>
                {lang === 'ar' ? <span className="font-nunito-sans">Here, everything is calculated</span> : <span className="font-ibm-plex">هنا كل شيء محسوب</span>}
              </p>
            </div>

            {/* Green statement: "كل خطوة لها هدف ... وكل تجربة لها نتيجة" */}
            {/* Figma: fontSize=36, wt=700, #00D084, lh=48 */}
            <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[36px] font-bold text-sparko-green text-center`} style={{ lineHeight: '48px' }}>
              {t('كل خطوة لها هدف ... وكل تجربة لها نتيجة', 'Every step has a goal... and every experience has a result')}
            </p>

            {/* ===== Phone Mockup + Feature Cards ===== */}
            {/* Figma: Frame 2121453275 — HORIZONTAL, itemSpacing=24, CENTER */}
            <div className="flex w-full items-center" style={{ gap: '24px' }}>
              {/* Phone Mockup — smaller for mobile fit */}
              <div className="flex-shrink-0" style={{ filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.15))' }}>
                <Image src="/phone-mockup.png" alt="Sparko App" width={200} height={400} className="h-auto object-contain" style={{ width: '200px', maxHeight: '400px' }} />
              </div>

              {/* Feature Cards Strip */}
              {/* Cards auto-distribute with flex-1 to fit without overflow */}
              <div className="flex gap-[12px] flex-1 min-w-0">
                {featureItems.map((card, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center flex-1 min-w-0"
                    style={{
                      padding: '16px',
                      gap: '16px',
                      borderRadius: '18px',
                      border: '1px solid rgba(0, 0, 0, 0.24)',
                    }}
                  >
                    <div className="w-[60px] h-[60px] flex items-center justify-center">
                      <Image src={card.icon} alt={lang === 'ar' ? card.ar : card.en} width={60} height={60} className="w-full h-full object-contain" />
                    </div>
                    {/* BILINGUAL per PDF: both languages visible simultaneously */}
                    {/* PRIMARY (page language): 20px, wt600 */}
                    {/* SECONDARY (other language): 18px, wt600 */}
                    {/* Arabic mode: AR 20px PRIMARY + EN 18px SECONDARY */}
                    {/* English mode: EN 18px PRIMARY + AR 20px SECONDARY */}
                    <p
                      className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[#2B2D2F] text-center`}
                      style={{
                        fontWeight: 600,
                        lineHeight: '32px',
                      }}
                    >
                      {lang === 'ar' ? <><span className="font-ibm-plex" style={{ fontSize: '20px' }}>{card.ar}</span><br/><span className="font-nunito-sans" style={{ fontSize: '18px' }}>{card.en}</span></> : <><span className="font-nunito-sans" style={{ fontSize: '18px' }}>{card.en}</span><br/><span className="font-ibm-plex" style={{ fontSize: '20px' }}>{card.ar}</span></>}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
