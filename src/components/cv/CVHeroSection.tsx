'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function CVHeroSection() {
  const { lang, toggle } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[45px] overflow-hidden">
      {/* ===== WHITE CARD CONTAINER ===== */}
      {/* Figma CV Hero: Group 1000004751 — Container (304:8293) */}
      {/* VERTICAL layout, spacing=100, pad L/R=100, white bg, cornerRadius=24 */}
      <div className="max-w-[97.5%] mx-auto bg-white rounded-[24px] overflow-hidden relative">
        <div className="px-[75px] pb-[75px]">
          {/* ===== NAVBAR ROW ===== */}
          {/* Same pattern as training landing page */}
          {/* Toggle group on START side, Logo on END side */}
          <div className="flex items-center justify-between pt-[24px]" style={{ paddingBottom: '16px' }}>
            <div className="flex items-center" style={{ gap: '23px' }}>
              {/* Saudi Flag / Language Toggle */}
              <button
                onClick={toggle}
                className="font-ibm-plex flex items-center justify-center gap-[8px] px-[12px] py-[6px] rounded-full text-[#2B2D2F] text-[13px] hover:bg-[#C8C8C8] transition-colors"
                style={{ background: 'rgba(175,175,175,0.1)', border: '0.8px solid rgba(126,126,126,0.2)' }}
              >
                <svg className="w-[15px] h-[6px]" viewBox="0 0 15 6" fill="#2B2D2F" opacity="0.6">
                  <path d="M7.5 6L0 0h15L7.5 6z" />
                </svg>
                <span className="text-[22px]">{lang === 'ar' ? '🇸🇦' : '🇬🇧'}</span>
              </button>
              {/* Ecosystem Badge */}
              <button
                className="font-ibm-plex flex items-center justify-center gap-[8px] px-[16px] py-[6px] rounded-full text-[#2B2D2F] hover:bg-[#C8C8C8] transition-colors"
                style={{ background: 'rgba(175,175,175,0.1)', fontSize: '12.8px', fontWeight: 500, border: '0.8px solid rgba(126,126,126,0.2)' }}
              >
                {t('منظومة', 'Ecosystem')} <span className="text-sparko-orange font-ibm-plex font-bold">Sparko.</span> {t('المتكاملة', 'Integrated')}
              </button>
            </div>
            {/* Logo */}
            <a href="/" className="flex items-center">
              <Image src="/logo.png" alt="Sparko" width={170} height={80} className="h-[80px] w-auto" priority />
            </a>
          </div>

          {/* Gap between navbar and hero content */}
          {/* Figma: itemSpacing=100 → proportional ~75px */}
          <div style={{ height: '75px' }} />

          {/* ===== HERO CONTENT ===== */}
          {/* Figma: Two-column layout — text side (right in RTL) + illustration side (left in RTL) */}
          {/* Container: HORIZONTAL, spacing=100 (proportional 75px) */}
          <div className="flex flex-row items-center" style={{ gap: '75px' }}>
            {/* ===== TEXT SIDE ===== */}
            {/* Figma: Container (304:8294) — VERTICAL, spacing=32, width ~40% */}
            <div className="w-[40%] flex flex-col items-start z-10" style={{ gap: '32px' }}>
              {/* Badge: "نسبة قبول عالية" */}
              {/* Figma: 12.8px, wt=500, #2B2D2F, bg=rgba(175,175,175,0.1), rounded pill */}
              <div
                className="inline-flex items-center gap-[8px] px-[16px] py-[6px] rounded-full"
                style={{ background: 'rgba(175,175,175,0.2)', border: '0.8px solid rgba(255,255,255,0.2)' }}
              >
                <span className="font-ibm-plex text-[14px] text-[#2B2D2F] font-medium" style={{ lineHeight: '19.2px' }}>
                  {t('نسبة قبول عالية', 'High acceptance rate')}
                </span>
              </div>

              {/* Heading */}
              {/* Figma: "أنشئ سيرة ذاتية احترافية تزيد فرص قبولك في التوظيف" */}
              {/* fontSize=40, wt=700, #2B2D2F, lh=60 */}
              {/* CV page heading: single line, all #2B2D2F (no orange break) */}
              <h1
                className="font-ibm-plex font-bold text-[#2B2D2F] text-start"
                style={{ fontSize: '40px', lineHeight: '60px' }}
              >
                {t(
                  'أنشئ سيرة ذاتية احترافية تزيد فرص قبولك في التوظيف',
                  'Create a professional CV that increases your hiring chances'
                )}
              </h1>

              {/* Subtitle */}
              {/* Figma: "هل تبحث عن أي وظيفة ؟ أنشئ سيرة ذاتية قوية خلال 5 دقائق..." */}
              {/* fontSize=20, wt=400, #4B5258, lh=32, ls=0.16 */}
              <p
                className="font-ibm-plex text-[#4B5258] font-normal text-start"
                style={{ fontSize: '20px', lineHeight: '32px', letterSpacing: '0.16px' }}
              >
                {t(
                  'هل تبحث عن أي وظيفة ؟ أنشئ سيرة ذاتية قوية خلال 5 دقائق مصممة لتتوافق مع الأنظمة و تبرزك قدراتك أمام مسؤول التوظيف',
                  'Looking for a job? Create a strong CV in 5 minutes — designed to match systems and highlight your skills to hiring managers'
                )}
              </p>

              {/* CTA Button */}
              {/* Figma: "ابدأ رحلتك الآن / Start your journey now" */}
              {/* 259.2×67.2px, bg=#FF5500, radius=40 (pill), pad=24/24/8/8, stroke=1.6px #FF5500 */}
              {/* Shadow: rgba(255,85,0,0.24), offset(0,4), radius=24, visible=False */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-[8px] px-[24px] py-[8px] text-white rounded-[40px] font-ibm-plex font-medium hover:bg-[#E64D00] transition-all duration-300"
                style={{ fontSize: '20px', fontWeight: 500, lineHeight: '24px', background: '#FF5500', border: '1.6px solid #FF5500' }}
              >
                <span>{t('ابدأ رحلتك الآن', 'Start your journey now')}</span>
              </a>

              {/* Badges row below CTA */}
              {/* Figma: 🇸🇦 flag pill (70.6×33.6, bg=#AFAFAF, radius=50) + "منظومة المتكاملة" pill (173.6×33.6) */}
              <div className="flex items-center" style={{ gap: '8px' }}>
                <div
                  className="inline-flex items-center justify-center gap-[8px] px-[12px] py-[6px] rounded-full text-[#2B2D2F]"
                  style={{ background: 'rgba(175,175,175,0.15)', fontSize: '12.8px', fontWeight: 500, lineHeight: '19.2px' }}
                >
                  <span className="text-[22px]">{lang === 'ar' ? '🇸🇦' : '🇬🇧'}</span>
                </div>
                <div
                  className="inline-flex items-center justify-center gap-[8px] px-[16px] py-[6px] rounded-full text-[#2B2D2F]"
                  style={{ background: 'rgba(175,175,175,0.15)', fontSize: '12.8px', fontWeight: 500, lineHeight: '19.2px' }}
                >
                  {t('منظومة', 'Ecosystem')} <span className="text-sparko-orange font-bold">Sparko.</span> {t('المتكاملة', 'Integrated')}
                </div>
              </div>
            </div>

            {/* ===== ILLUSTRATION SIDE ===== */}
            {/* Figma CV Hero: Right side (in LTR) has TWO images stacked */}
            {/* image 1 (309:9085): 660×495 — "landing-image.png-4.png" (CV illustration) */}
            {/* Group 1000004756 contains: image 1 + play icon + "in minutes" pill + download buttons */}
            {/* image 6 (304:8295): 572×900 — "landing-image.png-3.png" (left background person image) */}
            {/* In RTL: illustration on END (left) side */}
            <div className="w-[60%] flex-shrink-0 relative flex items-center justify-center">
              {/* Main CV illustration — 660×495 */}
              {/* Figma: image 1 — the primary CV illustration */}
              <div className="relative">
                <Image
                  src="/landing-image.png-4.png"
                  alt="CV Builder Illustration"
                  width={660}
                  height={495}
                  className="w-full max-h-[495px] object-contain"
                  priority
                />

                {/* Play icon overlay */}
                {/* Figma: 80×80 circle, bg=#F2EDED, inner circle radius=50 bg=#000000 */}
                {/* landing-play-icon.png-2.png */}
                <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] z-5">
                  <Image
                    src="/landing-play-icon.png-2.png"
                    alt="Play"
                    width={80}
                    height={80}
                    className="w-[80px] h-[80px]"
                  />
                </div>

                {/* "in minutes" pill */}
                {/* Figma: bg=#6FA7E0 (rgb(111,167,224)), radius=29, pad=16/16/8/8 */}
                {/* fontSize=14, wt=500, white, lh=20, ls=0.38 */}
                <div
                  className="absolute top-[20px] end-[20px] z-10 font-ibm-plex text-white font-medium rounded-[29px] px-[16px] py-[8px]"
                  style={{ background: '#6FA7E0', fontSize: '14px', lineHeight: '20px', letterSpacing: '0.38px' }}
                >
                  {t('in minutes', 'in minutes')}
                </div>

                {/* App Store / Google Play download buttons */}
                {/* Figma: White stroke SVG icons — Apple + Google download logos */}
                <div className="absolute bottom-[20px] start-[20px] z-10 flex items-center" style={{ gap: '12px' }}>
                  {/* Apple download SVG */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 16.56 2.93 11.3 4.7 7.72C5.57 5.94 7.36 4.86 9.28 4.84C10.56 4.81 11.78 5.72 12.57 5.72C13.36 5.72 14.85 4.62 16.4 4.8C17.07 4.83 18.89 5.08 20.07 6.78C19.96 6.85 17.62 8.24 17.65 11.1C17.69 14.52 20.62 15.63 20.65 15.64C20.62 15.72 20.17 17.28 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
                  </svg>
                  {/* Google Play download SVG */}
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                    <path d="M3 20.5V3.5C3 2.91 3.34 2.39 3.84 2.15L13.69 12L3.84 21.85C3.34 21.6 3 21.09 3 20.5Z" />
                    <path d="M16.81 15.12L6.05 21.34L14.54 12.85L16.81 15.12Z" />
                    <path d="M20.16 10.81C20.5 11.08 20.75 11.5 20.75 12C20.75 12.5 20.5 12.92 20.16 13.19L17.89 14.5L15.39 12L17.89 9.5L20.16 10.81Z" />
                    <path d="M6.05 2.66L16.81 8.88L14.54 11.15L6.05 2.66Z" />
                  </svg>
                </div>
              </div>

              {/* ===== MAJED BAQSHAN QUOTE CARD ===== */}
              {/* Figma: Testimonial quote card at bottom of illustration area */}
              {/* Similar structure to training page quote card */}
              {/* "Majed Baqshan" name: fontSize=32, wt=700, #B3A9A9 */}
              {/* Quote text about CV/resume */}
              {/* Positioned at bottom-end of illustration area */}
              <div
                className="absolute bottom-[0%] end-[-10px] z-10"
                style={{ maxWidth: '280px' }}
              >
                {/* Avatar — positioned ABOVE the card */}
                <div className="flex justify-center -mt-[31px] mb-[0px]">
                  <div
                    className="w-[64px] h-[64px] rounded-full overflow-hidden flex-shrink-0"
                    style={{ border: '2px solid #FF5500' }}
                  >
                    <Image src="/landing-majed-pic.png" alt={t('ماجد بقشان', 'Majed Baqshan')} width={64} height={64} className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Card Body */}
                {/* Figma: VERTICAL, spacing=12, pad=24, bg=rgba(255,85,0,0.8), cornerRadius=20 */}
                <div
                  className="rounded-[20px] p-[24px]"
                  style={{
                    background: 'rgba(255,85,0,0.8)',
                    boxShadow: '0 0 15px rgba(0,0,0,0.07), 0 25px 50px -12px rgba(0,0,0,0.25)',
                  }}
                >
                  {/* Quote mark */}
                  <span className="font-ibm-plex text-white text-[80px] font-normal leading-none" style={{ letterSpacing: '0.16px' }}>&ldquo;</span>

                  {/* Quote text — CV specific */}
                  {/* Figma: fontSize=23.2, wt=600, white, lh=44 */}
                  <p className="font-ibm-plex text-white font-semibold text-start" style={{ fontSize: '23px', lineHeight: '44px', marginTop: '-8px' }}>
                    {t(
                      'سيرة ذاتية قوية تصنع الفرق في قبولك بالوظيفة',
                      'A strong CV makes the difference in your job acceptance'
                    )}
                  </p>

                  {/* Author */}
                  {/* Figma: fontSize=16, wt=400, white, lh=24 */}
                  {/* "Majed Baqshan" in CV page: fontSize=32, wt=700, #B3A9A9 */}
                  <p className="font-ibm-plex text-white font-normal text-start" style={{ fontSize: '16px', lineHeight: '24px', marginTop: '12px' }}>
                    {t('ماجد بقشان', 'Majed Baqshan')}<br />{t('منذ 2015', 'Since 2015')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
