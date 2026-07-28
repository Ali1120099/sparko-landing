'use client';

import { useState } from 'react';
import { useLang } from '@/context/LanguageContext';
import WatchModal1 from './WatchModal1';
import WatchModal2 from './WatchModal2';

export default function WatchSection() {
  const { lang } = useLang();
  const t = (ar: string, en: string) => lang === 'ar' ? ar : en;
  const [activeModal, setActiveModal] = useState<'modal1' | 'modal2' | null>(null);

  return (
    <section className="relative py-[60px] overflow-hidden">
      <div className="max-w-[87.5%] mx-auto">
        <div
          className="rounded-[24px] overflow-hidden"
          style={{ background: 'linear-gradient(180deg, #273B65 0%, #182B51 100%)', border: '1.5px solid rgba(255, 254, 254, 0.4)', boxShadow: '0px 25px 50px -12px rgba(0, 0, 0, 0.25)', minHeight: '485px' }}
        >
          {/* Upper Two-Column */}
          <div className="relative grid grid-cols-2">
            <div className="absolute left-1/2 top-[24px] bottom-[24px] w-px bg-white/80 -translate-x-1/2" />

            {/* Right Column (RTL) / First column (LTR) — "ما هي تجربة واحدة" */}
            <div className="flex flex-col items-center justify-center py-[48px] pe-[56px]">
              <h3 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[32px] font-semibold text-center text-white`} style={{ lineHeight: '48px' }}>
                {t('ما هي تجربة واحدة … هي تجارب تتكرر', 'It\'s not just one experience… it\'s experiences that repeat')}
              </h3>
              <p className={`text-white ${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-normal mt-[6px]`} style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>
                {t('بنوك ، شركات ، جامعات ، جهات مختلفة', 'Banks, companies, universities, various organizations')}
              </p>
              {/* Play button — opens Modal 1 */}
              <div className="mt-[48px] flex flex-col items-center gap-[12px]">
                <button
                  onClick={() => setActiveModal('modal1')}
                  className="w-[80px] h-[80px] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                  style={{
                    backgroundColor: '#000000',
                    border: '3px solid rgba(255, 85, 0, 0.8)',
                    boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M10 6L22 14L10 22V6Z" fill="white" />
                  </svg>
                </button>
                <span className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-semibold text-white`} style={{ lineHeight: '32px' }}>
                  {t('شاهد', 'Watch')}
                </span>
              </div>
            </div>

            {/* Left Column (RTL) / Second column (LTR) — "من تجربة محلية" */}
            <div className="flex flex-col items-center justify-center py-[48px] ps-[56px]">
              <h3 className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[32px] font-semibold text-center text-white`} style={{ lineHeight: '48px' }}>
                {lang === 'ar' ? <><span className="font-ibm-plex">من تجربة محلية … إلى أثر عالمي</span><br/><span className="font-nunito-sans text-[20px] font-normal" style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>What started here… reached the world</span></> : <><span className="font-nunito-sans">From a local experience… to a global impact</span><br/><span className="font-ibm-plex text-[20px] font-normal" style={{ lineHeight: '28px', letterSpacing: '0.16px' }}>من تجربة محلية … إلى أثر عالمي</span></>}
              </h3>
              {/* Play button — opens Modal 2 */}
              <div className="mt-[48px] flex flex-col items-center gap-[12px]">
                <button
                  onClick={() => setActiveModal('modal2')}
                  className="w-[80px] h-[80px] rounded-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform"
                  style={{
                    backgroundColor: '#000000',
                    border: '3px solid rgba(255, 85, 0, 0.8)',
                    boxShadow: '0px 4px 4px rgba(1, 7, 255, 0.24)',
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                    <path d="M10 6L22 14L10 22V6Z" fill="white" />
                  </svg>
                </button>
                <span className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[20px] font-semibold text-white`} style={{ lineHeight: '32px' }}>
                  {t('شاهد', 'Watch')}
                </span>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/80 mx-[56px]" />

          {/* Bottom */}
          <div className="flex items-center justify-center py-[36px] px-[32px]">
            <p className={`${lang === 'ar' ? 'font-ibm-plex' : 'font-nunito-sans'} text-[32px] font-bold text-white text-center`} style={{ lineHeight: '44px', letterSpacing: '0.16px' }}>
              {t('التدريب الميداني … ليس مجرد حضور بل تجربة تُبنى وفق معيار واضح', 'Field training… is not just attendance but an experience built according to a clear standard')}
            </p>
          </div>
        </div>
      </div>

      {/* Modals */}
      <WatchModal1 isOpen={activeModal === 'modal1'} onClose={() => setActiveModal(null)} />
      <WatchModal2 isOpen={activeModal === 'modal2'} onClose={() => setActiveModal(null)} />
    </section>
  );
}
