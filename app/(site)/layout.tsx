import { Suspense } from 'react';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { LanguageProvider } from '@/components/LanguageToggle';
import { AlertBannerServer } from '@/components/AlertBannerServer';

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      {/* Alerts are fetched with no-store so emergency banners appear immediately */}
      <Suspense fallback={null}>
        <AlertBannerServer />
      </Suspense>
      <SkipToContent />
      <Nav />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </LanguageProvider>
  );
}
