'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function CVHeroSection() {
  const { lang, toggle } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[45px] overflow-hidden">
      {/* ===== WHITE CARD CONTAINER ===== */}
      {/* Figma: Container 304:8294 — 1872×900px */}
      {/* VERTICAL layout, itemSpacing=100, pad L100 R100 T0 B0, white bg, cornerRadius=24 */}
      <div className="max-w-[97.5%] mx-auto bg-white rounded-[24px] overflow-hidden relative">
        <div className="px-[100px]">
          {/* ===== NAVBAR ROW ===== */}
          {/* Figma: Logo Row 304:8297 — 1672×148.88px */}
          {/* HORIZONTAL, counterAxisAlignItems=CENTER, paddingTop=24 */}
          {/* Toggle group is FIRST child (START side), Logo is SECOND child (END side) */}
          <div className="flex items-center justify-between pt-[24px]" style={{ paddingBottom: '16px' }}>
            <div className="flex items-center" style={{ gap: '23px' }}>
              {/* Saudi Flag / Language Toggle */}
              {/* Figma: Saudi Badge 335:306 — 70.6×33.6px */}
              {/* HORIZONTAL, center-center, itemSpacing=8, pad 12/12/6/6 */}
              {/* cornerRadius=50, fill=rgb(175,175,175) opacity 0.1, stroke=rgb(126,126,126) opacity 0.2, strokeWeight=0.8 */}
              {/* Children: Chevron vector (11×6) + 🇸🇦 text (fontSize=22, wt=500, #2B2D2F, lh=19.2) */}
              <button
                onClick={toggle}
                className="font-ibm-plex flex items-center justify-center gap-[8px] px-[12px] py-[6px] rounded-full text-[#2B2D2F] text-[13px] hover:bg-[#C8C8C8] transition-colors"
                style={{ background: 'rgba(175,175,175,0.1)', border: '0.8px solid rgba(126,126,126,0.2)' }}
              >
                <svg className="w-[11px] h-[6px]" viewBox="0 0 15 6" fill="#2B2D2F" opacity="0.6">
                  <path d="M7.5 6L0 0h15L7.5 6z" />
                </svg>
                <span className="text-[22px]" style={{ lineHeight: '19.2px', fontWeight: 500 }}>{lang === 'ar' ? '🇸🇦' : '🇬🇧'}</span>
              </button>
              {/* Ecosystem Badge */}
              {/* Figma: منظومة Badge 335:311 — 173.6×33.6px */}
              {/* HORIZONTAL, counterAxisAlignItems=CENTER, itemSpacing=8, pad 16/16/6/6 */}
              {/* cornerRadius=50, fill=rgb(175,175,175) opacity 0.1, stroke=rgb(126,126,126) opacity 0.2, strokeWeight=0.8 */}
              {/* Children: "منظومة                   المتكاملة" text (19 spaces for Sparko logo gap) + Sparko logo inline */}
              {/* Text: fontSize=12.8, wt=500, #2B2D2F, lh=19.2 */}
              <button
                className="font-ibm-plex flex items-center justify-center gap-[8px] px-[16px] py-[6px] rounded-full text-[#2B2D2F] hover:bg-[#C8C8C8] transition-colors"
                style={{ background: 'rgba(175,175,175,0.1)', fontSize: '12.8px', fontWeight: 500, lineHeight: '19.2px', border: '0.8px solid rgba(126,126,126,0.2)' }}
              >
                {t('منظومة', 'Ecosystem')} <span className="text-sparko-orange font-ibm-plex font-bold">Sparko.</span> {t('المتكاملة', 'Integrated')}
              </button>
            </div>
            {/* Logo — SECOND child (END side) */}
            <a href="/" className="flex items-center">
              <Image src="/logo.png" alt="Sparko" width={170} height={80} className="h-[80px] w-auto" priority />
            </a>
          </div>

          {/* ===== HERO CONTENT ===== */}
          {/* Figma: Content Column 304:8296 — 1672×679.68px */}
          {/* VERTICAL layout, counterAxisAlignItems=MAX, itemSpacing=150 */}
          {/* Proportional: itemSpacing 150 → 112px for viewport */}
          <div style={{ height: '112px' }} />

          {/* ===== TWO-COLUMN LAYOUT ===== */}
          {/* Text side (~40%) on START (RTL: right), illustration side (~60%) on END (RTL: left) */}
          <div className="flex flex-row items-center gap-0 relative">
            {/* ===== TEXT SIDE ===== */}
            {/* Figma: Heading + CTA Container 304:8361 — 524×380.80px */}
            {/* VERTICAL, primaryAxisAlignItems=CENTER, itemSpacing=32 */}
            <div className="w-[40%] pe-[40px] flex flex-col items-start z-10" style={{ gap: '32px' }}>
              {/* ===== BADGE ROW ===== */}
              {/* Figma: Badge Row 305:8856 — 470×33.60px */}
              {/* HORIZONTAL, primaryAxisAlignItems=MAX, counterAxisAlignItems=CENTER, itemSpacing=10 */}
              {/* Badge Pill 305:8857 — 113.6×33.6px */}
              {/* HORIZONTAL, counterAxisAlignItems=CENTER, itemSpacing=8, pad 16/16/6/6 */}
              {/* cornerRadius=50, fill=rgb(175,175,175) opacity 0.1, stroke=rgb(126,126,126) opacity 0.2, strokeWeight=0.8 */}
              {/* Badge Text 305:8858: EXACT "نسبة قبول عالية" (15 chars) */}
              {/* fontSize=12.8, wt=500, fill=#2B2D2F, lh=19.2, ls=0 */}
              <div
                className="inline-flex items-center gap-[8px] px-[16px] py-[6px] rounded-full"
                style={{ background: 'rgba(175,175,175,0.1)', border: '0.8px solid rgba(126,126,126,0.2)' }}
              >
                <span className="font-ibm-plex text-[#2B2D2F] font-medium" style={{ fontSize: '12.8px', lineHeight: '19.2px' }}>
                  {t('نسبة قبول عالية', 'High acceptance rate')}
                </span>
              </div>

              {/* ===== HEADING ===== */}
              {/* Figma: Heading Inner 305:8859 — 470×120px */}
              {/* VERTICAL, primaryAxisAlignItems=CENTER, counterAxisAlignItems=MAX */}
              {/* Text 305:8860: EXACT characters = "أنشئ سيرة ذاتية احترافية\u2028تزيد فرص قبولك في التوظيف\r" */}
              {/* Line 1: "أنشئ سيرة ذاتية احترافية" */}
              {/* Line 2: "تزيد فرص قبولك في التوظيف" */}
              {/* COLOR SEGMENTS (characterStyleOverrides): */}
              {/* Chars 0-15 "أنشئ سيرة ذاتية " → #2B2D2F (dark gray) */}
              {/* Chars 16-23 "احترافية" → #2B2D2F (override 3, same dark gray!) */}
              {/* Char 24: \u2028 line separator */}
              {/* Chars 25-33 "تزيد فرص " → #2B2D2F */}
              {/* Chars 34-49 "قبولك في التوظيف" → #FF5500 (ORANGE!) */}
              {/* fontSize=40, wt=700, lh=60, ls=0 */}
              <div className="flex flex-col" style={{ gap: '0px' }}>
                <h1 className="font-ibm-plex font-bold text-start" style={{ fontSize: '40px', lineHeight: '60px' }}>
                  {lang === 'ar' ? (
                    <>
                      <span className="text-[#2B2D2F]">أنشئ سيرة ذاتية </span>
                      <span className="text-[#2B2D2F]">احترافية</span>
                      <br />
                      <span className="text-[#2B2D2F]">تزيد فرص </span>
                      <span className="text-[#FF5500]">قبولك في التوظيف</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[#2B2D2F]">Create a professional CV </span>
                      <br />
                      <span className="text-[#2B2D2F]">that increases your </span>
                      <span className="text-[#FF5500]">hiring chances</span>
                    </>
                  )}
                </h1>
              </div>

              {/* ===== SUBTITLE + CHECKMARKS ===== */}
              {/* Figma: Subtitle Area 311:9497 — 524×96px */}
              {/* HORIZONTAL, primaryAxisAlignItems=MAX, itemSpacing=12 */}
              {/* Children: Subtitle text (488×96) + Checkmark column (24×96) */}
              {/* Subtitle Text 305:8861: EXACT characters */}
              {/* "هل تبحث عن أي وظيفة ؟\u2028أنشئ سيرة ذاتية قوية خلال 5 دقائق \u2028مصممة لتتوافق مع الأنظمة و تبرزك قدراتك أمام مسؤول التوظيف" */}
              {/* 3 visual lines split by \u2028: */}
              {/* Line 1: "هل تبحث عن أي وظيفة ؟" */}
              {/* Line 2: "أنشئ سيرة ذاتية قوية خلال 5 دقائق " */}
              {/* Line 3: "مصممة لتتوافق مع الأنظمة و تبرزك قدراتك أمام مسؤول التوظيف" */}
              {/* fontSize=20, wt=400, fill=#4B5258, lh=32, ls=0.16 */}
              {/* OVERRIDE: chars 57-80 ("مصممة لتتوافق مع الأنظمة") use ls=0.0 */}
              {/* Checkmark icons: 3 icons (24×24 each, fill=#4B5258), stacked vertically */}
              <div className="flex flex-row items-start" style={{ gap: '12px' }}>
                <p
                  className="font-ibm-plex text-[#4B5258] font-normal text-start"
                  style={{ fontSize: '20px', lineHeight: '32px', letterSpacing: '0.16px' }}
                >
                  {t(
                    'هل تبحث عن أي وظيفة ؟\nأنشئ سيرة ذاتية قوية خلال 5 دقائق\nمصممة لتتوافق مع الأنظمة و تبرزك قدراتك أمام مسؤول التوظيف',
                    'Looking for a job?\nCreate a strong CV in 5 minutes\nDesigned to match systems and highlight your skills to hiring managers'
                  )}
                </p>
                {/* Checkmark icons column — 3 icons stacked */}
                {/* Figma: 311:9495, 311:9498, 311:9500 — each 24×24, fill=#4B5258 */}
                <div className="flex flex-col justify-between" style={{ gap: '24px' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#4B5258"><path d="M9 16.17L4.83 12l-1.42 1.41L9 18.99l12-12-1.41-1.41L9 16.17z"/></svg>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#4B5258"><path d="M9 16.17L4.83 12l-1.42 1.41L9 18.99l12-12-1.41-1.41L9 16.17z"/></svg>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#4B5258"><path d="M9 16.17L4.83 12l-1.42 1.41L9 18.99l12-12-1.41-1.41L9 16.17z"/></svg>
                </div>
              </div>

              {/* ===== CTA BUTTON ===== */}
              {/* Figma: Link 304:8369 — 259.20×67.20px */}
              {/* HORIZONTAL, center-center, itemSpacing=8, pad 24/24/8/8 */}
              {/* cornerRadius=40 (pill), fill=#FF5500, stroke=#FF5500 strokeWeight=1.6 */}
              {/* Shadow: rgb(255,85,0) alpha=0.24, offset(0,4), radius=24, visible=False */}
              {/* CTA Text 304:8371: EXACT "ابدأ رحلتك الآن\r\nStart your journey now" */}
              {/* BILINGUAL: Arabic on line 1, English on line 2 */}
              {/* fontSize=20, wt=500, fill=white, lh=24, ls=0, textAlign=CENTER */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-[8px] px-[24px] py-[8px] text-white rounded-[40px] font-ibm-plex font-medium hover:bg-[#E64D00] transition-all duration-300"
                style={{ fontSize: '20px', fontWeight: 500, lineHeight: '24px', background: '#FF5500', border: '1.6px solid #FF5500' }}
              >
                <span>{t('ابدأ رحلتك الآن', 'Start your journey now')}</span>
              </a>

              {/* ===== BOTTOM BADGE ROW ===== */}
              {/* Figma: Bottom Badge Row 335:305 — 267.20×33.60px */}
              {/* HORIZONTAL, counterAxisAlignItems=CENTER, itemSpacing=23 */}
              {/* Saudi Badge 335:306: 70.6×33.6px, same style as navbar badge */}
              {/* منظومة Badge 335:311: 173.6×33.6px, same style */}
              <div className="flex items-center" style={{ gap: '23px' }}>
                {/* Saudi flag pill */}
                <div
                  className="inline-flex items-center justify-center gap-[8px] px-[12px] py-[6px] rounded-full text-[#2B2D2F]"
                  style={{ background: 'rgba(175,175,175,0.1)', border: '0.8px solid rgba(126,126,126,0.2)', fontSize: '12.8px', fontWeight: 500, lineHeight: '19.2px' }}
                >
                  <svg className="w-[11px] h-[6px]" viewBox="0 0 15 6" fill="#2B2D2F" opacity="0.6">
                    <path d="M7.5 6L0 0h15L7.5 6z" />
                  </svg>
                  <span className="text-[22px]" style={{ lineHeight: '19.2px', fontWeight: 500 }}>{lang === 'ar' ? '🇸🇦' : '🇬🇧'}</span>
                </div>
                {/* منظومة المتكاملة pill */}
                {/* Figma EXACT: "منظومة                   المتكاملة" (19 spaces for inline logo) */}
                <div
                  className="inline-flex items-center justify-center gap-[8px] px-[16px] py-[6px] rounded-full text-[#2B2D2F]"
                  style={{ background: 'rgba(175,175,175,0.1)', border: '0.8px solid rgba(126,126,126,0.2)', fontSize: '12.8px', fontWeight: 500, lineHeight: '19.2px' }}
                >
                  {t('منظومة', 'Ecosystem')} <span className="text-sparko-orange font-ibm-plex font-bold">Sparko.</span> {t('المتكاملة', 'Integrated')}
                </div>
              </div>
            </div>

            {/* ===== ILLUSTRATION SIDE ===== */}
            {/* Figma: Group 1000004756 (309:9081) — 660×495px */}
            {/* GROUP (not auto-layout) — absolute positioned children */}
            {/* Contains: Background image (660×495, opacity 0.88) + Avatar + "in minutes" pill + play icon */}
            {/* NO quote/testimonial card — the gray overlay (238×40) is EMPTY */}
            {/* Background image 304:8295: 572×900 on the left side */}
            {/* In RTL: illustration on END (left) side */}
            <div className="w-[60%] flex-shrink-0 relative flex items-center justify-center">
              {/* ===== BACKGROUND PERSON IMAGE ===== */}
              {/* Figma: image 6 (304:8295) — 572×900px, STRETCH fill */}
              {/* imageRef visible: 9b0484c8b4f8ad2b0bf0211cbd1fa4ea1bd72710 */}
              {/* This is the large background image on the illustration side */}
              {/* In Figma: placed at position (400,1) relative to container */}
              <Image
                src="/landing-image.png"
                alt="Sparko CV"
                width={572}
                height={900}
                className="absolute inset-0 w-full h-full object-cover rounded-[24px]"
                priority
              />

              {/* ===== TESTIMONIAL/CV ILLUSTRATION ===== */}
              {/* Figma: image 1 (309:9085) — 660×495px */}
              {/* imageRef: 78a96d798b7dd3967246798c600a876f3f06670a */}
              {/* opacity=0.88, scaleMode=FILL */}
              {/* This is overlaid on top of the background image */}
              {/* Group 1000004756 contains: this image + avatar + "in minutes" pill + play icon */}
              <div className="relative">
                <Image
                  src="/landing-image.png-4.png"
                  alt="CV Builder"
                  width={660}
                  height={495}
                  className="w-full max-h-[495px] object-contain"
                  style={{ opacity: 0.88 }}
                  priority
                />

                {/* ===== AVATAR ===== */}
                {/* Figma: Avatar 309:9089 — 80×80px */}
                {/* cornerRadius=50 (circle), fill=solid black + IMAGE fill */}
                {/* imageRef: 0db308973303c4849a2d2d86f230eaed601f8237 */}
                {/* stroke=rgb(189,179,179) #BDB3B3, strokeWeight=2.5 */}
                {/* Avatar Container 309:9088: 92×112px, fill=rgb(242,237,237) #F2EDED */}
                {/* NOTE: In Figma the avatar is part of the illustration area, NOT a quote card */}
                {/* "Majed Baqshan" name (309:9087): fontSize=32, wt=700, #B3A9A9, lh=60, LEFT */}
                {/* There is NO "Since 2015" text — not in the Figma data */}
                <div className="absolute" style={{ top: '20px', left: '20px' }}>
                  <div
                    className="w-[92px] h-[112px] rounded-[12px] flex flex-col items-center justify-center"
                    style={{ background: '#F2EDED' }}
                  >
                    <div
                      className="w-[80px] h-[80px] rounded-full overflow-hidden flex-shrink-0"
                      style={{ border: '2.5px solid #BDB3B3' }}
                    >
                      <Image src="/landing-play-icon.png-2.png" alt="Avatar" width={80} height={80} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>

                {/* ===== "in minutes" PILL ===== */}
                {/* Figma: 309:9090 — 132.80×40px */}
                {/* HORIZONTAL, center-center, itemSpacing=5.8, pad 16/16/8/8 */}
                {/* cornerRadius=29, fill=rgb(111,167,224) #6FA7E0 */}
                {/* Text 309:9096: EXACT "in minutes" (10 chars) */}
                {/* fontSize=14, wt=500, fill=white, lh=20, ls=0.379 */}
                <div
                  className="absolute top-[20px] end-[20px] z-10 font-ibm-plex text-white font-medium rounded-[29px] px-[16px] py-[8px]"
                  style={{ background: '#6FA7E0', fontSize: '14px', lineHeight: '20px', letterSpacing: '0.379px' }}
                >
                  in minutes
                </div>

                {/* ===== "Majed Baqshan" NAME ===== */}
                {/* Figma: 309:9087 — EXACT "Majed Baqshan" (13 chars) */}
                {/* fontSize=32, wt=700, fill=rgb(179,169,169) #B3A9A9, lh=60, LEFT */}
                {/* width=231, height=60 */}
                {/* Positioned within the illustration area */}
                <div
                  className="absolute bottom-[20px] start-[20px] z-10 font-ibm-plex font-bold text-start"
                  style={{ fontSize: '32px', lineHeight: '60px', color: '#B3A9A9' }}
                >
                  Majed Baqshan
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
