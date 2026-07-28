'use client';

import Image from 'next/image';
import { useLang } from '@/context/LanguageContext';

export default function CTASection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;

  return (
    <section className="relative py-[60px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        <div
          className="rounded-[24px] overflow-hidden relative"
          style={{
            background: 'radial-gradient(circle at center, #21345A 0%, #0C1B3A 100%)',
            border: '1.5px solid rgba(255, 254, 254, 0.4)',
            boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)',
            height: '427px',
          }}
        >
          <div className="flex flex-col items-center py-[44px] px-[48px]" style={{ gap: '44px' }}>
            {/* Pill/Badge */}
            <div className="inline-flex items-center" style={{ gap: '8px', padding: '6px 16px', background: 'rgba(255, 255, 255, 0.10)', borderRadius: '50px', border: '0.8px solid rgba(255, 255, 255, 0.6)' }}>
              <span className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[16px] font-medium text-white`} style={{ lineHeight: '19.2px' }}>
                {lang === 'ar' ? <span className="font-ibm-plex">منظومة</span> : <span className="font-nunito-sans">Ecosystem</span>}
              </span>
              <Image src="/logo.png" alt="Sparko." width={51} height={24} className="h-[24px] w-auto" />
              <span className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[16px] font-medium text-white`} style={{ lineHeight: '19.2px' }}>
                {lang === 'ar' ? <span className="font-ibm-plex">المتكاملة</span> : <span className="font-nunito-sans">Integrated</span>}
              </span>
            </div>

            {/* Heading */}
            <h2 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[40px] font-bold text-white text-center`} style={{ lineHeight: '48px' }}>
              {t('جاهز أنت الآن تبني قصة نجاحك؟', 'Are you ready to build your success story?')}
            </h2>

            {/* Subtitle */}
            <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[24px] font-normal text-white text-center`} style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>
              {t('تجربة تعيشها ... و نتيجة تشوفها', 'An experience you live... and a result you see')}
            </p>

            {/* CTA Button */}
            <a
              href="#contact"
              className="inline-flex flex-col items-center justify-center font-ibm-plex"
              style={{
                padding: '8px 24px',
                background: '#FF5500',
                borderRadius: '40px',
                color: '#FFFFFF',
                fontSize: '20px',
                fontWeight: 500,
                lineHeight: '24px',
                boxShadow: '0px 4px 24px 12px rgba(255, 85, 0, 0.24)',
              }}
            >
              {/* Figma TEXT: "ابدأ رحلتك الآن\r\nStart your journey now" — bilingual, NO overrides, both lines 20px */}
              <span className="text-center">{lang === 'ar' ? <><span className="font-ibm-plex">ابدأ رحلتك الآن</span><br/><span className="font-nunito-sans">Start your journey now</span></> : <><span className="font-nunito-sans">Start your journey now</span><br/><span className="font-ibm-plex">ابدأ رحلتك الآن</span></>}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
