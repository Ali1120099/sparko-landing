'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import StoriesModal from './StoriesModal';

// Figma: 7 icon items in the dark strip
// Each: 80x80 icon circle (fill=#000000 EXPLICITLY by Figma, stroke=#FF5500 wt=3) + text (fontSize=20, wt=600, white, lh=32)
// Last item "لحظة السؤال" has a play icon inside
const testimonialItems = [
  { id: 1, ar: 'لحظة السؤال', en: 'The Question Moment', isPlay: true },
  { id: 2, ar: 'الخطوة الأولى', en: 'The First Step', isPlay: false },
  { id: 3, ar: 'يصنع نفسه', en: 'Building Himself', isPlay: false },
  { id: 4, ar: 'دليل يثبت مستواه', en: 'Proof of Competence', isPlay: false },
  { id: 5, ar: 'كنا معه يوم بيوم', en: 'With Him Day by Day', isPlay: false },
  { id: 6, ar: 'نجاح يجيب أصدقائه', en: 'Success Brings Friends', isPlay: false },
  { id: 7, ar: 'الفوز المستحق', en: 'Deserved Win', isPlay: false },
];

export default function TestimonialsSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const [storiesOpen, setStoriesOpen] = useState(false);
  const [storiesSlide, setStoriesSlide] = useState(0);

  return (
    <section id="testimonials" className="relative py-[60px] overflow-hidden">
      {/* Figma: Frame 2121453265 (180:5759) — VERTICAL, spacing=100, counterAxisAlignItems=CENTER */}
      {/* Inside: Background+Border+Shadow (180:5760) — the dark card */}
      <div className="relative z-10 max-w-[87.5%] mx-auto">
        {/* ===== DARK CARD CONTAINER ===== */}
        {/* Figma: Background+Border+Shadow (180:5760) */}
        {/* VERTICAL, center-center, spacing=44, pad=44 all, cornerRadius=24 */}
        {/* fill: linear-gradient(180deg, #273C65 → #182B51) */}
        {/* stroke: rgba(255,255,255,0.4), strokeWeight=1 */}
        {/* shadow: DROP_SHADOW rgba(0,0,0,0.25) offset(0,25) radius=50 spread=-12 */}
        {/* HorizontalBorder+Blur: ABSOLUTE, stroke rgba(43,127,255,1), strokeWeight=1 — blue glow line */}
        <div
          className="rounded-[24px] overflow-hidden relative"
          style={{
            background: 'linear-gradient(180deg, #273B65 0%, #182B51 100%)',
            border: '1.5px solid rgba(255, 255, 255, 0.4)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '44px',
            height: '388px',
          }}
        >
          {/* Blue glow line at bottom — ABSOLUTE */}
          {/* Figma: HorizontalBorder+Blur (180:5762) — stroke rgba(43,127,255,1), 1px, with blur */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px]"
            style={{
              borderTop: '1px solid rgba(43, 127, 255, 0.7)',
              filter: 'blur(10px)',
            }}
          />

          {/* ===== CONTENT AREA ===== */}
          {/* Figma: VERTICAL, center-center, spacing=44 */}
          <div className="flex flex-col items-center justify-center" style={{ gap: '44px' }}>
            {/* ===== TITLE AREA ===== */}
            {/* Figma: Frame 2121453366 (302:8003) — VERTICAL, center, spacing=24 */}
            {/* Contains: heading group + subtitle */}
            <div className="flex flex-col items-center text-center" style={{ gap: '24px' }}>
              {/* Heading with inline logo */}
              {/* Figma: Group 1000004750 (302:8002) — 884x66 */}
              {/* Text: " مع [Sparko logo] التدريب الميداني يتحول إلى نجاح حقيقي " (fontSize=40, wt=700, white, lh=48, CENTER) */}
              {/* Logo (140x66) positioned inline within the text line */}
              <h1 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[40px] font-bold text-white inline-flex items-center flex-wrap justify-center`} style={{ lineHeight: '48px', textAlign: 'center' }}>
                &ldquo;{' '}
                {t('مع', 'With')}{' '}
                {/* Figma: logo (261:140) — 140×66.225px, purple+orange vectors */}
                {/* Using orange/colored logo version for dark background */}
                <Image
                  src="/logo.png"
                  alt="Sparko."
                  width={132}
                  height={62}
                  className="inline-block align-middle mx-[4px]"
                  style={{ height: '62px', width: '132px' }}
                />{' '}
                {t('التدريب الميداني يتحول إلى نجاح حقيقي', 'Field Training turns into real success')}{' '}
                &rdquo;
              </h1>

              {/* Subtitle */}
              {/* Figma: TEXT (180:5768) — "نتيجة حقيقية … تتكرر كل يوم" */}
              {/* fontSize=20, wt=400, white, lh=28, ls=0.16, CENTER */}
              {/* Container (180:5765) — VERTICAL, counter=CENTER, spacing=24 */}
              <p
                className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-normal text-white`}
                style={{ lineHeight: '28px', letterSpacing: '0.16px' }}
              >
                &ldquo;{t('نتيجة حقيقية … تتكرر كل يوم', 'A real result… repeated every day')}&rdquo;
              </p>
            </div>

            {/* ===== ICON STRIP WITH ARROWS ===== */}
            {/* Figma: Frame 2121453292 (180:5769) — HORIZONTAL, SPACE_BETWEEN, center, spacing=24 */}
            {/* Contains: left arrow (18x36 white) + dark strip + right arrow (18x36 white) */}
            <div className="flex items-center justify-between w-full" style={{ gap: '24px' }}>
              {/* Left Arrow */}
              {/* Figma: weui:arrow-filled (18x36), fill=white */}
              <button className="text-white hover:text-white/80 transition-colors flex-shrink-0" aria-label={t('السابق', 'Previous')}>
                {lang === 'ar' ? <ChevronRight className="w-[18px] h-[36px]" /> : <ChevronLeft className="w-[18px] h-[36px]" />}
              </button>

              {/* ===== ICON STRIP ===== */}
              {/* Figma: Frame 1686552644 (180:5772) — HORIZONTAL, SPACE_BETWEEN, center */}
              {/* Figma fill: visible=false → STRIP IS TRANSPARENT */}
              {/* space-between auto-distributes items to fit container without overflow */}
              {/* NO black/dark background — this was the user's bug report */}
              <div
                className="flex items-center flex-1 min-w-0"
                style={{
                  justifyContent: 'space-between',
                }}
              >
                {testimonialItems.map((item) => (
                  <div key={item.id} className="flex flex-col items-center justify-center" style={{ gap: '20px', padding: '0 24px' }}>
                    {/* Icon Circle */}
                    {/* Figma: 80x80, cornerRadius=50 */}
                    {/* Figma: stroke=rgba(255,85,0,0.8) wt=3, shadow=rgba(1,7,255,0.24) */}
                    {/* لحظة السؤال: fill=#000000 (solid ONLY, no image) — Figma explicit */}
                    {/* Other 6 circles: fill=#000000 + IMAGE overlay → use #182B51 safe fallback */}
                    <button
                      className="w-[80px] h-[80px] rounded-full flex items-center justify-center overflow-hidden cursor-pointer hover:scale-105 transition-transform relative group"
                      style={{
                        background: '#000000',
                        border: '2.5px solid rgba(255, 85, 0, 0.8)',
                        boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
                      }}
                      onClick={() => {
                        setStoriesSlide(item.id - 1);
                        setStoriesOpen(true);
                      }}
                    >
                      {item.isPlay ? (
                        <svg width="24" height="24" viewBox="0 0 30 31" fill="white" style={{ filter: 'drop-shadow(0px 4px 4px rgba(255, 255, 255, 0.25))' }}>
                          <path d="M10 6L22 15.5L10 25V6Z" />
                        </svg>
                      ) : (
                        <>
                          <Image
                            src="/avatar-person.png"
                            alt={lang === 'ar' ? item.ar : item.en}
                            width={80}
                            height={80}
                            className="w-full h-full object-contain"
                          />
                          {/* Small play overlay to indicate clickable */}
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg width="16" height="16" viewBox="0 0 30 31" fill="white">
                              <path d="M10 6L22 15.5L10 25V6Z" />
                            </svg>
                          </div>
                        </>
                      )}
                    </button>
                    {/* Text label */}
                    {/* Figma: fontSize=20, wt=600, white, lh=32, CENTER */}
                    <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-semibold text-white text-center`} style={{ lineHeight: '32px' }}>
                      {lang === 'ar' ? item.ar : item.en}
                    </p>
                  </div>
                ))}
              </div>

              {/* Right Arrow */}
              <button className="text-white hover:text-white/80 transition-colors flex-shrink-0" aria-label={t('التالي', 'Next')}>
                {lang === 'ar' ? <ChevronLeft className="w-[18px] h-[36px]" /> : <ChevronRight className="w-[18px] h-[36px]" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Stories Modal — opens when clicking لحظة السؤال play icon */}
      <StoriesModal
        isOpen={storiesOpen}
        onClose={() => setStoriesOpen(false)}
        initialSlide={storiesSlide}
      />
    </section>
  );
}
