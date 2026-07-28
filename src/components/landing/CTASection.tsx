'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function CTASection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  // ═══════════════════════════════════════════════════════════════
  // FIGMA EXACT SPECIFICATIONS — Node 334:106
  // ═══════════════════════════════════════════════════════════════
  //
  // CARD (334:106): 1680×426.933
  // cornerRadius=24, fill: radial-gradient(#21355A→#0C1B3A)
  // stroke: rgba(255,255,255,0.12) 1.5px INSIDE
  // shadow: 0px 25px 50px -12px rgba(0,0,0,0.25)
  // padding: T=44 R=48 B=44 L=48
  // layout: HORIZONTAL, gap=24
  //
  // CONTAINER (334:116): 1581×335.933, VERTICAL, gap=44
  // layoutSizingHorizontal=FILL, layoutSizingVertical=HUG
  //
  // BADGE (334:118): 197.6×33.6
  // layout: HORIZONTAL, gap=8
  // padding: L=16 R=16 T=6 B=6
  // fill: rgba(255,255,255,0.1)
  // stroke: rgba(255,255,255,0.6) 0.8px INSIDE
  // cornerRadius=50
  // Text: "منظومة المتكاملة" 16px w500 lh19.2 white
  // Logo: Sparko. 52×24.6
  //
  // HEADING+SUBTITLE (334:183): 522×92, VERTICAL, gap=16
  // Heading (334:185): "جاهز أنت الآن تبني قصة نجاحك؟"
  //   fontSize=40, Bold, lh=48, white
  // Subtitle (334:186): "تجربة تعيشها ... و نتيجة تشوفها"
  //   fontSize=24, Regular, lh=28, ls=0.16, white, textAlign=RIGHT
  //
  // CTA+BADGES (349:278): 256×122.33, VERTICAL, gap=24
  // CTA BUTTON (334:187): 256×65, HORIZONTAL, gap=8
  //   fill: #FF5500, cornerRadius=40
  //   padding: L=24 R=24 T=8 B=8
  //   primaryAxisAlign=CENTER, counterAxisAlign=CENTER
  //   Text: "ابدأ رحلتك الآن\nStart your journey now"
  //     fontSize=20, w500, lh=24, white, CENTER
  //
  // STORE BADGES ROW (349:257): 256×33.33, HORIZONTAL, gap=12
  // Apple badge (349:248): 100×33.33, Type=Light, Lang=English
  //   border-radius=6.67px, border=0.83px solid #FFFFFF, background=#FFFFFF
  //   Text layout: width=61.67, height=25, gap=2.5, top=4.17, left=30
  //     Small: "Download on the" / Large: "App Store"
  // Play Store badge (349:238): 100×33.33, Type=Light, Lang=English
  //   border-radius=6.67px, border=0.83px solid #FFFFFF, background=#FFFFFF
  //   Text layout: width=61.67, height=25, gap=2.5, top=4.17, left=30
  //     Small: "GET IT ON" / Large: "Google Play"

  // ═══════════════════════════════════════════════════════════════

  return (
    <section className="relative py-[24px] lg:py-[40px]">
      <div className="max-w-[88%] lg:max-w-[86%] mx-auto">
        {/* ── THE CARD ── Figma: 334:106 */}
        <div
          className="rounded-[24px] overflow-hidden relative"
          style={{
            background: 'radial-gradient(50% 50% at 50% 50%, #21355A 0%, #0C1B3A 100%)',
            border: '1.5px solid #FFFFFF1F',
            boxShadow: '0px 25px 50px -12px #00000040',
            height: '427px',
          }}
        >
          {/* ── BLUE GLOW LINE ── */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px] pointer-events-none z-[1]"
            style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
          />

          {/* ── CONTENT CONTAINER ── Figma: 334:116 */}
          {/* VERTICAL, gap=44, FILL horizontal, HUG vertical */}
          {/* Figma: padding T=44 R=48 B=44 L=48 */}
          <div
            className="flex flex-col items-center justify-center"
            style={{
              position: 'relative',
              zIndex: 2,
              padding: '44px 48px',
              gap: '44px',
              width: '100%',
              height: '100%',
            }}
          >
            {/* ── BADGE ── Figma: 334:118 */}
            {/* HORIZONTAL, gap=8, padding L=16 R=16 T=6 B=6 */}
            {/* fill: rgba(255,255,255,0.1), stroke: rgba(255,255,255,0.6) 0.8px INSIDE */}
            {/* cornerRadius=50 */}
            <div
              className="inline-flex items-center"
              style={{
                gap: '8px',
                padding: '6px 16px',
                background: 'rgba(255, 255, 255, 0.10)',
                borderRadius: '50px',
                border: '0.8px solid rgba(255, 255, 255, 0.6)',
              }}
            >
              {lang === 'ar' ? (
                <>
                  <span className="font-ibm-plex text-[16px] font-medium text-white" style={{ lineHeight: '19.2px' }}>
                    منظومة
                  </span>
                  <Image src="/sparko-logo-white.png" alt="Sparko." width={52} height={25} className="h-[25px] w-auto" />
                  <span className="font-ibm-plex text-[16px] font-medium text-white" style={{ lineHeight: '19.2px' }}>
                    المتكاملة
                  </span>
                </>
              ) : (
                <>
                  <span className="font-nunito-sans text-[16px] font-medium text-white" style={{ lineHeight: '19.2px' }}>
                    Integrated
                  </span>
                  <Image src="/sparko-logo-white.png" alt="Sparko." width={52} height={25} className="h-[25px] w-auto" />
                  <span className="font-nunito-sans text-[16px] font-medium text-white" style={{ lineHeight: '19.2px' }}>
                    Ecosystem
                  </span>
                </>
              )}
            </div>

            {/* ── HEADING + SUBTITLE ── Figma: 334:183 */}
            {/* VERTICAL, gap=16 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
              {/* ── HEADING ── Figma: 334:185 */}
              {/* fontSize=40, Bold, lh=48, white */}
              <h2 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[24px] lg:text-[40px] font-bold text-white text-center`}
                style={{ lineHeight: '48px' }}
              >
                {t('جاهز أنت الآن تبني قصة نجاحك؟', 'Are you ready to build your success story?')}
              </h2>

              {/* ── SUBTITLE ── Figma: 334:186 */}
              {/* fontSize=24, Regular, lh=28, ls=0.16, white */}
              <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[16px] lg:text-[24px] font-normal text-white text-center w-full`}
                style={{ lineHeight: '28px', letterSpacing: '0.16px' }}
              >
                {t('تجربة تعيشها ... و نتيجة تشوفها', 'An experience you live... and a result you see')}
              </p>
            </div>

            {/* ── CTA + STORE BADGES ── Figma: 349:278 */}
            {/* VERTICAL, gap=24 */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
              {/* ── CTA BUTTON ── Figma: 334:187 */}
              {/* 256×65, bg #FF5500, cornerRadius=40 */}
              {/* padding: L=24 R=24 T=8 B=8, gap=8 */}
              {/* Text: 20px w500 lh=24 white */}
              <a
                href="#contact"
                className="inline-flex flex-col items-center justify-center"
                style={{
                  background: '#FF5500',
                  borderRadius: '40px',
                  padding: '8px 24px',
                  color: '#FFFFFF',
                  fontSize: '20px',
                  fontWeight: 500,
                  lineHeight: '24px',
                  textDecoration: 'none',
                  width: '256px',
                  height: '65px',
                }}
              >
                {lang === 'ar' ? (
                  <span className="text-center">
                    <span className="font-ibm-plex">ابدأ رحلتك الآن</span>
                    <br />
                    <span className="font-nunito-sans">Start your journey now</span>
                  </span>
                ) : (
                  <span className="text-center">
                    <span className="font-nunito-sans">Start your journey now</span>
                    <br />
                    <span className="font-ibm-plex">ابدأ رحلتك الآن</span>
                  </span>
                )}
              </a>

              {/* ── STORE BADGES ── Figma: 349:257 */}
              {/* HORIZONTAL, gap=12 */}
              {/* Apple badge: 100×33.33, Play Store badge: 100×33.33 */}
              {/* Spec: border-radius=6.67px, border=0.83px solid #FFFFFF, background=#FFFFFF */}
              <div className="flex items-center" style={{ gap: '12px' }}>
                {/* App Store badge — Light, English */}
                <a href="#" className="block"
                  style={{
                    borderRadius: '6.67px',
                    background: '#FFFFFF',
                    border: '0.83px solid #FFFFFF',
                    overflow: 'hidden',
                  }}
                >
                  <Image
                    src="/app-store-badge.svg"
                    alt="Download on the App Store"
                    width={100}
                    height={34}
                    style={{
                      width: '100px',
                      height: '33.33px',
                      borderRadius: '6.67px',
                    }}
                    priority
                  />
                </a>
                {/* Google Play badge — Light, English */}
                <a href="#" className="block"
                  style={{
                    borderRadius: '6.67px',
                    background: '#FFFFFF',
                    border: '0.83px solid #FFFFFF',
                    overflow: 'hidden',
                  }}
                >
                  <Image
                    src="/google-play-badge.svg"
                    alt="Get it on Google Play"
                    width={100}
                    height={34}
                    style={{
                      width: '100px',
                      height: '33.33px',
                      borderRadius: '6.67px',
                    }}
                    priority
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
