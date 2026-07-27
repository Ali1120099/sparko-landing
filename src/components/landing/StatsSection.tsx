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
    <section className="relative py-[45px] overflow-hidden">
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

              {/* NOT bilingual per Figma cache — separate AR and EN nodes */}
              {/* Toggle: show ONE language at a time */}
              {/* AR: منذ 2015 ، نتائج مستمرة حتى اليوم (fontSize=20, wt=600) */}
              {/* EN: Since 2015, results that continue (fontSize=20, wt=600) */}
              <div className="flex flex-col">
                <p
                  className="font-ibm-plex text-[20px] font-semibold text-white text-start"
                  style={{ lineHeight: '32px' }}
                >
                  {lang === 'ar' ? 'منذ 2015 ، نتائج مستمرة حتى اليوم' : 'Since 2015, results that continue'}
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
                  {/* NOT bilingual per Figma cache — separate AR and EN nodes */}
                  {/* Toggle: show ONE language at a time */}
                  {/* AR: fontSize=20, wt600 | EN: fontSize=20, wt600 */}
                  <p
                    className="font-ibm-plex text-[20px] font-semibold text-white text-center"
                    style={{ lineHeight: '32px' }}
                  >
                    {lang === 'ar' ? stat.arTitle : stat.enTitle}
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
