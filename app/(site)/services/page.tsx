import type { Metadata } from 'next';
import { ServiceGrid } from '@/components/services/ServiceGrid';
import { CherokeeText } from '@/components/CherokeeText';
import { SERVICES } from '@/lib/services';

export const metadata: Metadata = {
  title: 'All Services',
  description:
    'Find Cherokee Nation services including health, education, housing, employment, elder care, and more. All 22 departments serving Cherokee citizens.',
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <CherokeeText srLabel="Services in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎠᏂᏍᎪᎸᏓ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-3">
          All Services
        </h1>
        <p className="text-cn-muted text-lg max-w-2xl">
          Find the service or program you need. Use the search box or filter by
          category below.
        </p>
      </div>

      <ServiceGrid services={SERVICES} />
    </div>
  );
}
