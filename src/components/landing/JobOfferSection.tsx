'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function JobOfferSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const isRTL = lang === 'ar';

  // ═══════════════════════════════════════════════════════════════
  // FIGMA EXACT SPECIFICATIONS — Node 180:5953 (LTR card)
  // Scaled ×0.75 for 1440px viewport (Figma = 1920px)
  // ═══════════════════════════════════════════════════════════════

  // CARD (180:5953): 1680×400 → 1260×300
  // cornerRadius=24 → 18, fill: radial-gradient(#2B4373→#05122D)
  // stroke: rgba(255,255,255,0.12) 1.5px
  // shadow: 0px 25px 50px -12px rgba(0,0,0,0.25)

  // CONTENT FRAME (180:5958): 1678×397 → ~1258×298
  // Fills stack (bottom to top):
  //   1) Solid white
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
  // Layout: paddingLeft/Right=120→90, itemSpacing=44→33
  // primaryAxisAlignItems=MIN (items start from LEFT)
  // counterAxisAlignItems=CENTER
  //
  // Children positions (LTR):
  //   Icon circle: left=120, right=1338 → LEFT side
  //   Text container: left=384, right=632 → LEFT side (same as icon)
  //   Photo visible: right side (632+px from right edge)

  // ICON CIRCLE (180:5959): 220→165px, cornerRadius=110→83
  // padding=22→17, stroke: rgba(255,85,0,0.6) 2.5px→2px
  // shadow: drop rgba(255,85,0,1) offset(0,-3→-2) radius=100→75
  // backdropBlur: 50→37.5px

  // INNER ELLIPSE (180:5960): 176→132px
  // stroke: rgba(255,85,0,0.6) 1.5px→1px, layerBlur: 1→0.75px

  // BRIEFCASE ICON (180:5962): 120→90px, fill: rgba(255,85,0,1)

  // TEXT CONTAINER (180:5964): 662→497px, VERTICAL, CENTER
  // gap=24→18

  // TEXT 1 (180:5965): "النتيجة التي تستحقها كل تجربة حقيقية"
  // fontSize=32→24, Regular, lh=28→21, ls=0.16→0.12, white, CENTER

  // HEADING ROW (180:5966): gap=12→9
  // "عرض وظيفي" (180:5967): fontSize=40→30, Bold, lh=48→36, #FF5500
  // Check icon (180:5968): 48→36px

  // TEXT 3 (180:5972): "من احدى الجهات بعد انتهاء التدريب وتقييم الأداء"
  // fontSize=24→18, Regular, lh=28→21, ls=0.16→0.12, white, CENTER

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
    <section className="relative py-[60px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        {/* ── THE CARD ── */}
        <div
          className="rounded-[18px] overflow-hidden relative"
          style={{
            background: 'radial-gradient(circle at center, #2B4373 0%, #05122D 100%)',
            boxShadow: '0px 19px 38px -9px rgba(0, 0, 0, 0.25)',
            height: '400px',
          }}
        >
          {/* ── VIGNETTE ── Figma: 180:5957 has visible=false on fill, so NOT rendered */}

          {/* ── BLUE GLOW LINE ── Figma: 180:5955 */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px] pointer-events-none z-[1]"
            style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
          />

          {/* ── BACKGROUND PHOTO ── Figma: fill #2 (IMAGE) */}
          {/* SEPARATED from gradient overlay so it NEVER re-evaluates on language change */}
          {/* This is the KEY fix for the language-switch image bug */}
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
          {/* Background fills are now in SEPARATE divs above (image + gradient) */}
          {/* This div only handles flex layout — no background property */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              direction: 'ltr',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: justifyContent,
              padding: '0px 60px',
              gap: '24px',
              width: '100%',
              height: '100%',
            }}
          >
            {/* ── ICON CIRCLE ── Figma: 180:5959 */}
            {/* 220→165px, cornerRadius=110→83 */}
            {/* stroke: rgba(255,85,0,0.6) 2.5→2px INSIDE */}
            {/* effects: DROP_SHADOW orange offset(0,-3→-2) r=100→75 */}
            {/*          BACKGROUND_BLUR r=50→37.5 */}
            {/* fill: visible=false → transparent bg */}
            {/* All children ABSOLUTE centered for pixel-perfect positioning */}
            {/* (CSS border reduces content area; absolute centering bypasses this) */}
            <div
              className="flex-shrink-0 rounded-full relative"
              style={{
                width: '120px',
                height: '120px',
                border: '2px solid rgba(255, 85, 0, 0.6)',
                boxSizing: 'border-box',
                boxShadow: '0px -2px 75px 0px rgba(255, 85, 0, 1)',
                backdropFilter: 'blur(37.5px)',
              }}
            >
              {/* ── INNER ELLIPSE ── Figma: 180:5960 */}
              {/* 176→132px, stroke: rgba(255,85,0,0.6) 2.5→2px INSIDE */}
              {/* fill: visible=false, LAYER_BLUR r=1→0.75px */}
              {/* Absolute centered: left edge at 16.5px from outer boundary ≈ Figma 22×0.75 */}
              <div
                className="rounded-full pointer-events-none"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '96px',
                  height: '96px',
                  border: '2px solid rgba(255, 85, 0, 0.6)',
                  boxSizing: 'border-box',
                  filter: 'blur(0.75px)',
                }}
              />

              {/* ── ORANGE GLOW ── Figma: 180:5961 */}
              {/* 147×134 → 110×101px, fill rgba(255,85,0,0.24) */}
              {/* LAYER_BLUR r=50→37.5px → soft orange glow */}
              <div
                className="rounded-full pointer-events-none"
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                  width: '80px',
                  height: '73px',
                  background: 'rgba(255, 85, 0, 0.24)',
                  filter: 'blur(37.5px)',
                }}
              />

              {/* ── BRIEFCASE ICON ── Figma: 180:5962 */}
              {/* 120→90px, ABSOLUTE centered */}
              <div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
                style={{ width: '65px', height: '65px' }}
              >
                <Image
                  src="/icon-joboffer-briefcase.svg"
                  alt="Work"
                  width={65}
                  height={65}
                  className="w-[65px] h-[65px] object-contain"
                />
              </div>
            </div>

            {/* ── TEXT CONTAINER ── Figma: 180:5964 */}
            {/* direction matches text language for proper bidi rendering */}
            <div style={{
              direction: isRTL ? 'rtl' : 'ltr',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '12px',
              maxWidth: '380px',
            }}>
              {/* ── TEXT 1 ── Figma: 180:5965 */}
              <p
                className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[24px] font-normal text-white w-full`}
                style={{ lineHeight: '21px', letterSpacing: '0.12px', textAlign: 'center' }}
              >
                {t('النتيجة التي تستحقها كل تجربة حقيقية', 'The result you deserve for every real experience')}
              </p>

              {/* ── HEADING ROW ── Figma: 180:5966 */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '9px',
                direction: 'ltr',
              }}>
                {isRTL ? (
                  <>
                    <div className="flex-shrink-0" style={{ width: '28px', height: '28px' }}>
                      <Image
                        src="/icon-joboffer-check.png"
                        alt="Verified"
                        width={28}
                        height={28}
                        className="w-full h-full object-contain"
                        style={{ filter: 'drop-shadow(0px 2px 14px rgba(255, 85, 0, 1))' }}
                        priority
                      />
                    </div>
                    <p
                      className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[30px] font-bold`}
                      style={{ lineHeight: '36px', color: '#FF5500' }}
                    >
                      عرض وظيفي
                    </p>
                  </>
                ) : (
                  <>
                    <p
                      className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[30px] font-bold`}
                      style={{ lineHeight: '36px', color: '#FF5500' }}
                    >
                      Job Offer
                    </p>
                    <div className="flex-shrink-0" style={{ width: '28px', height: '28px' }}>
                      <Image
                        src="/icon-joboffer-check.png"
                        alt="Verified"
                        width={28}
                        height={28}
                        className="w-full h-full object-contain"
                        style={{ filter: 'drop-shadow(0px 2px 14px rgba(255, 85, 0, 1))' }}
                        priority
                      />
                    </div>
                  </>
                )}
              </div>

              {/* ── TEXT 3 ── Figma: 180:5972 */}
              <p
                className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[18px] font-normal text-white w-full`}
                style={{ lineHeight: '21px', letterSpacing: '0.12px', textAlign: 'center' }}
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
