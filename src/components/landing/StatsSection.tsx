'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

const stats = [
  { icon: '/icon-stats-thumb.png', arTitle: 'نتائج تتكرر… وليست صدفة', enTitle: 'Repeatable results — not luck' },
  { icon: '/icon-stats-clock.png', arTitle: 'نتائج تُقاس بوضوح', enTitle: 'Clearly measurable outcomes' },
  { icon: '/icon-stats-grid.png', arTitle: 'تقييم مبني على الأداء', enTitle: 'Performance-based evaluation' },
  { icon: '/icon-stats-person.png', arTitle: 'تجارب موثقة', enTitle: 'Documented experiences' },
];

export default function StatsSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[60px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        {/* Figma: 180:5911 — Background+Border+Shadow */}
        {/* VERTICAL, CENTER-CENTER, padding 44/48/44/48, cornerRadius=24 */}
        {/* fill: radial-gradient(#21355A → #0C1B3A) */}
        {/* stroke: rgba(255,255,255,0.12), strokeWeight=1.5, INSIDE */}
        {/* shadow: rgba(0,0,0,0.25) offset(0,25) radius=50 spread=-12 */}
        <div
          className="rounded-[24px] overflow-hidden relative"
          style={{
            background: 'radial-gradient(circle at center, #21345A 0%, #0C1B3A 100%)',
            border: '1.5px solid rgba(255, 254, 254, 0.12)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            padding: '44px 48px',
            height: '240px',
          }}
        >
          {/* Decorative vignette overlay — Figma: 180:5915 */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at center, rgba(3,9,20,0) 20%, rgba(3,9,20,0.8) 95%)',
            }}
          />

          {/* Blue glow line — Figma: 180:5913 (visible=false, kept for consistency) */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[103%] h-[1px] pointer-events-none"
            style={{ borderTop: '1px solid rgba(43, 127, 255, 0.7)', filter: 'blur(10px)' }}
          />

          {/* Figma: 180:5916 — Frame 2121453276 */}
          {/* HORIZONTAL, CENTER, itemSpacing=44 */}
          {/* Order reversed: text+trophy → divider → stat items */}
          {/* So Trophy appears on START side (RIGHT in RTL) */}
          {/* z-10 so vignette overlay doesn't darken text/icons */}
          <div className="relative z-10 flex items-center" style={{ gap: '32px' }}>
            {/* Figma: 180:5947 — Text+Image frame */}
            <div className="flex items-center flex-shrink-0" style={{ gap: '24px' }}>
              {/* Trophy image */}
              <div
                className="flex-shrink-0"
                style={{
                  width: '100px',
                  height: '90px',
                  filter: 'drop-shadow(0px 5px 100px rgba(255, 167, 38, 0.6))',
                }}
              >
                <Image
                  src="/stats-image.png"
                  alt="Sparko Trophy"
                  width={100}
                  height={90}
                  className="w-full h-full object-contain"
                  priority
                />
              </div>

              {/* Text frame — Figma: trophy PRIMARY 24px wt=700 lh=31.2px + SECONDARY 18px wt=700 lh=23.4px */}
              {/* Both languages shown simultaneously, swap on toggle */}
              <div className="flex flex-col" style={{ gap: '4px' }}>
                <p
                  className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-white text-start`}
                  style={{ fontSize: '24px', fontWeight: 700, lineHeight: '31.2px' }}
                >
                  {lang === 'ar' ? <><span className="font-ibm-plex">منذ 2015 ،</span><br/><span className="font-ibm-plex">نتائج مستمرة حتى اليوم</span></> : <><span className="font-nunito-sans">Since 2015,</span><br/><span className="font-nunito-sans">results that continue today</span></>}
                </p>
                <p
                  className={`${lang === 'ar' ? 'font-nunito-sans' : 'font-ibm-plex'} text-start`}
                  style={{ fontSize: '18px', fontWeight: 700, lineHeight: '23.4px', color: '#FF5500' }}
                >
                  {lang === 'ar' ? <><span className="font-nunito-sans">Since 2015,</span><br/><span className="font-nunito-sans">results that continue today</span></> : <><span className="font-ibm-plex">منذ 2015 ،</span><br/><span className="font-ibm-plex">نتائج مستمرة حتى اليوم</span></>}
                </p>
              </div>
            </div>

            {/* Vertical divider */}
            <div className="flex-shrink-0" style={{ width: '1.5px', alignSelf: 'stretch', background: 'rgba(255, 255, 255, 0.24)' }} />

            {/* Stat items row */}
            <div className="flex items-center flex-1 min-w-0" style={{ gap: '24px' }}>
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center"
                  style={{ flex: '1 1 0px', gap: '12px' }}
                >
                  <div className="w-[36px] h-[36px] flex items-center justify-center flex-shrink-0">
                    <Image src={stat.icon} alt={lang === 'ar' ? stat.arTitle : stat.enTitle} width={36} height={36} className="w-full h-full object-contain" />
                  </div>
                  {/* Bilingual stat title — Figma: PRIMARY 24px wt=700 lh=28.8px + SECONDARY 18px wt=400 lh=27px */}
                  <p
                    className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-white text-center`}
                    style={{ fontSize: '24px', fontWeight: 700, lineHeight: '28.8px' }}
                  >
                    {lang === 'ar' ? <><span className="font-ibm-plex">{stat.arTitle}</span><br/><span className="font-nunito-sans" style={{ fontSize: '18px', fontWeight: 400, lineHeight: '27px' }}>{stat.enTitle}</span></> : <><span className="font-nunito-sans">{stat.enTitle}</span><br/><span className="font-ibm-plex" style={{ fontSize: '18px', fontWeight: 400, lineHeight: '27px' }}>{stat.arTitle}</span></>}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
