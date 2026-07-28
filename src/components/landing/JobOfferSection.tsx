'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function JobOfferSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';

  // ═══════════════════════════════════════════════════════════════
  // FIGMA EXACT SPECIFICATIONS — Node 180:5953 (LTR card)
  // All values are original Figma pixels (1920px viewport)
  // Mobile values are proportionally scaled
  // ═══════════════════════════════════════════════════════════════

  // CARD (180:5953): 1680×400, cornerRadius=24
  // fill: radial-gradient(#21355A→#0C1B3A)
  // stroke: rgba(255,255,255,0.12) 1.5px INSIDE
  // shadow: 0px 25px 50px -12px rgba(0,0,0,0.25)

  // CONTENT FRAME (180:5958): 1678×397, HORIZONTAL
  // Fills stack (bottom to top):
  //   1) Solid white (visible)
  //   2) IMAGE — scaleMode=STRETCH (background photo)
  //   3) GRADIENT_LINEAR — language-dependent overlay
  //
  // LTR gradient (180:5958):
  //   0%   → rgba(17,24,39, 1.0)   — fully opaque LEFT (text side)
  //   61.5% → rgba(17,24,39, 0.8)  — 80% opacity middle
  //   100% → rgba(102,102,102, 0)  — transparent RIGHT (photo side)
  //
  // RTL gradient (304:8669, opacity 0.9 on fill):
  //   0%   → rgba(102,102,102, 0)   — transparent LEFT (photo side)
  //   38.5% → rgba(17,24,39, 0.72)  — 72% opacity middle (0.8×0.9)
  //   100% → rgba(17,24,39, 0.9)   — 90% opacity RIGHT (text side) (1.0×0.9)
  //
  // Layout: paddingLeft/Right=120, itemSpacing=44
  // counterAxisAlignItems=CENTER
  // Children positions (LTR):
  //   Icon circle: left=120 → LEFT side
  //   Text container: left=384 → LEFT side (same as icon)

  // ICON CIRCLE (180:5959): 220×220, cornerRadius=110
  // padding=22, stroke: rgba(255,85,0,0.6) 2.5px INSIDE
  // shadow: drop rgba(255,85,0,1) offset(0,-3) radius=100
  // backdropBlur: 50px

  // INNER ELLIPSE (180:5960): 176×176
  // stroke: rgba(255,85,0,0.6) 2.5px INSIDE, layerBlur: 1px

  // ORANGE GLOW (180:5961): 147×134
  // fill: rgba(255,85,0,0.24), layerBlur: 50px

  // BRIEFCASE ICON (180:5962): 120×120, inner vector 110×82
  // fill: rgba(255,85,0,1)

  // TEXT CONTAINER (180:5964): 662×152, VERTICAL, CENTER
  // gap=24

  // TEXT 1 (180:5965): "النتيجة التي تستحقها كل تجربة حقيقية"
  // fontSize=32, Regular, lh=28, ls=0.16, white, CENTER

  // HEADING ROW (180:5966): gap=12
  // "عرض وظيفي" (180:5967): fontSize=40, Bold, lh=48, #FF5500
  // Check icon (180:5968): 48×48

  // TEXT 3 (180:5972): "من احدى الجهات بعد انتهاء التدريب وتقييم الأداء"
  // fontSize=24, Regular, lh=28, ls=0.16, white, CENTER

  // ═══════════════════════════════════════════════════════════════

  const gradientLTR = 'linear-gradient(to right, rgba(17,24,39,1) 0%, rgba(17,24,39,0.8) 61.5%, rgba(102,102,102,0) 100%)';
  const gradientRTL = 'linear-gradient(to right, rgba(102,102,102,0) 0%, rgba(17,24,39,0.72) 38.5%, rgba(17,24,39,0.9) 100%)';
  // ── LAYOUT LOGIC ──
  // Arabic (RTL): icon+text on LEFT → gradient opaque LEFT → transparent RIGHT
  //   (Same as Figma LTR gradient, because Arabic content is on the LEFT side)
  // English (LTR): icon+text on RIGHT → gradient opaque RIGHT → transparent LEFT
  //   (Same as Figma RTL gradient, because English content is on the RIGHT side)
  // Background image stays in the SAME position regardless of language
  const gradientOverlay = isRTL ? gradientLTR : gradientRTL;

  // Using direction:ltr so flex properties are always physical LEFT→RIGHT
  // Arabic: content LEFT → flex-start
  // English: content RIGHT → flex-end
  const justifyContent = isRTL ? 'flex-start' : 'flex-end';

  return (
    <section className="relative py-[24px] lg:py-[40px]">
      <div className="max-w-[88%] lg:max-w-[86%] mx-auto">
        {/* ── THE CARD ── Figma: 180:5953 */}
        <div
          className="rounded-[24px] overflow-hidden relative"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, #21355A 0%, #0C1B3A 100%)',
            border: '1.5px solid #FFFFFF1F',
            boxShadow: '0px 25px 50px -12px #00000040',
            height: '400px',
          }}
        >
          {/* ── BLUE GLOW LINE ── Figma: 180:5955 */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px] pointer-events-none z-[1]"
            style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
          />

          {/* ── BACKGROUND PHOTO ── Figma: fill #2 (IMAGE), scaleMode=STRETCH */}
          {/* SEPARATED from gradient overlay so it NEVER re-evaluates on language change */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'url("/joboffer-bg-original.png")',
              backgroundSize: 'cover',
              backgroundPosition: 'center 15%',
              backgroundRepeat: 'no-repeat',
            }}
          />

          {/* ── GRADIENT OVERLAY ── Figma: fill #3 (GRADIENT_LINEAR) */}
          {/* SEPARATED div — only THIS changes on language toggle */}
          {/* Arabic: opaque LEFT → transparent RIGHT (gradientLTR) */}
          {/* English: transparent LEFT → opaque RIGHT (gradientRTL) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: gradientOverlay }}
          />

          {/* ── CONTENT FRAME ── Figma: 180:5958 */}
          {/* Figma: layoutSizingHorizontal=FIXED (1678px) → covers entire card */}
          {/* Figma: layoutSizingVertical=FILL → fills parent height */}
          {/* direction:ltr so CSS flex/gradients are always physical */}
          {/* Figma: paddingLeft=120, paddingRight=120, itemSpacing=44 */}
          {/* Figma: counterAxisAlignItems=CENTER */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              direction: 'ltr',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: justifyContent,
              padding: '0px 32px',
              gap: '44px',
              width: '100%',
              height: '100%',
            }}
            className="lg:!px-[120px]"
          >
            {/* ── ICON CIRCLE ── Figma: 180:5959 */}
            {/* 220×220, cornerRadius=110, stroke: rgba(255,85,0,0.6) 2.5px INSIDE */}
            {/* effects: DROP_SHADOW orange offset(0,-3) r=100 */}
            {/*          BACKGROUND_BLUR r=50 */}
            {/* fill: visible=false → transparent bg */}
            <div
              className="w-[140px] h-[140px] lg:w-[220px] lg:h-[220px] flex-shrink-0 rounded-full relative"
              style={{
                boxShadow: '0px -3px 100px 0px rgba(255, 85, 0, 1)',
                backdropFilter: 'blur(50px)',
              }}
            >
              {/* ── OUTER ELLIPSE RING ── Figma: 180:5959 border */}
              {/* stroke: rgba(255,85,0,0.6) 2.5px INSIDE */}
              {/* Mobile: inset-[14px] (140-112=28/2=14), Desktop: inset-[22px] (220-176=44/2=22) */}
              <div
                className="absolute inset-[14px] lg:inset-[22px] rounded-full"
                style={{
                  border: '2.5px solid rgba(255, 85, 0, 0.6)',
                }}
              />

              {/* ── INNER ELLIPSE ── Figma: 180:5960 */}
              {/* 176×176, stroke: rgba(255,85,0,0.6) 2.5px, layerBlur: 1px */}
              {/* Absolute centered inside the outer ring */}
              {/* Mobile: ~112×112, Desktop: 176×176 */}
              <div
                className="block lg:hidden absolute rounded-full pointer-events-none"
                style={{
                  width: '112px',
                  height: '112px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  border: '2.5px solid rgba(255, 85, 0, 0.6)',
                  boxSizing: 'border-box',
                  filter: 'blur(1px)',
                }}
              />
              <div
                className="hidden lg:block absolute rounded-full pointer-events-none"
                style={{
                  width: '176px',
                  height: '176px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  border: '2.5px solid rgba(255, 85, 0, 0.6)',
                  boxSizing: 'border-box',
                  filter: 'blur(1px)',
                }}
              />

              {/* ── ORANGE GLOW ── Figma: 180:5961 */}
              {/* 147×134, fill rgba(255,85,0,0.24), layerBlur: 50px */}
              {/* Mobile: ~94×86, Desktop: 147×134 */}
              <div
                className="block lg:hidden absolute rounded-full pointer-events-none"
                style={{
                  width: '94px',
                  height: '86px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'rgba(255, 85, 0, 0.24)',
                  filter: 'blur(50px)',
                }}
              />
              <div
                className="hidden lg:block absolute rounded-full pointer-events-none"
                style={{
                  width: '147px',
                  height: '134px',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  background: 'rgba(255, 85, 0, 0.24)',
                  filter: 'blur(50px)',
                }}
              />

              {/* ── BRIEFCASE ICON ── Figma: 180:5962 */}
              {/* 120×120 container, inner vector 110×82 */}
              {/* Mobile: ~76×76, Desktop: 120×120 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[76px] h-[76px] lg:w-[120px] lg:h-[120px] flex items-center justify-center">
                <Image
                  src="/icon-joboffer-briefcase.svg"
                  alt="Briefcase"
                  width={110}
                  height={82}
                  className="w-[70px] h-[52px] lg:w-[110px] lg:h-[82px] object-contain"
                />
              </div>
            </div>

            {/* ── TEXT CONTAINER ── Figma: 180:5964 */}
            {/* 662×152, VERTICAL, counterAxisAlignItems=CENTER, gap=24 */}
            <div
              style={{
                direction: isRTL ? 'rtl' : 'ltr',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '24px',
              }}
            >
              {/* ── TEXT 1 ── Figma: 180:5965 */}
              {/* fontSize=32, Regular, lh=28, ls=0.16, white, CENTER */}
              <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] lg:text-[32px] font-normal text-white text-center w-full`}
                style={{ lineHeight: '1.4', letterSpacing: '0.16px' }}
              >
                {t('النتيجة التي تستحقها كل تجربة حقيقية', 'The result you deserve for every real experience')}
              </p>

              {/* ── HEADING ROW ── Figma: 180:5966 */}
              {/* gap=12, primaryAxisAlignItems=CENTER, counterAxisAlignItems=CENTER */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                direction: 'ltr',
              }}>
                {isRTL ? (
                  <>
                    {/* Check icon — Figma: 48×48 */}
                    <div className="flex-shrink-0 w-[32px] h-[32px] lg:w-[48px] lg:h-[48px]">
                      <Image
                        src="/icon-joboffer-check.png"
                        alt="Verified"
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                        style={{ filter: 'drop-shadow(0px 2px 14px rgba(255, 85, 0, 1))' }}
                        priority
                      />
                    </div>
                    {/* "عرض وظيفي" — Figma: fontSize=40, Bold, lh=48, #FF5500 */}
                    <p
                      className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[28px] lg:text-[40px] font-bold`}
                      style={{ lineHeight: '48px', color: '#FF5500' }}
                    >
                      عرض وظيفي
                    </p>
                  </>
                ) : (
                  <>
                    {/* "Job Offer" — Figma: fontSize=40, Bold, lh=48, #FF5500 */}
                    <p
                      className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[28px] lg:text-[40px] font-bold`}
                      style={{ lineHeight: '48px', color: '#FF5500' }}
                    >
                      Job Offer
                    </p>
                    {/* Check icon — Figma: 48×48 */}
                    <div className="flex-shrink-0 w-[32px] h-[32px] lg:w-[48px] lg:h-[48px]">
                      <Image
                        src="/icon-joboffer-check.png"
                        alt="Verified"
                        width={48}
                        height={48}
                        className="w-full h-full object-contain"
                        style={{ filter: 'drop-shadow(0px 2px 14px rgba(255, 85, 0, 1))' }}
                        priority
                      />
                    </div>
                  </>
                )}
              </div>

              {/* ── TEXT 3 ── Figma: 180:5972 */}
              {/* fontSize=24, Regular, lh=28, ls=0.16, white, CENTER */}
              <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[16px] lg:text-[24px] font-normal text-white text-center w-full`}
                style={{ lineHeight: '1.4', letterSpacing: '0.16px' }}
              >
                {t('من احدى الجهات بعد انتهاء التدريب وتقييم الأداء', 'From one of the organizations after completing training and performance evaluation')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
