'use client';

import CVHeroSection from '@/components/cv/CVHeroSection';

export default function CVPage() {
  return (
    <main
      className="min-h-screen flex flex-col"
      style={{ background: 'radial-gradient(circle at center, #2B4373 0%, #05122D 100%)' }}
    >
      <CVHeroSection />
    </main>
  );
}
