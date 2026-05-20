import type { Metadata } from 'next';
import { CherokeeText } from '@/components/CherokeeText';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Employment',
  description:
    'Find job opportunities with the Cherokee Nation, the largest employer in northeastern Oklahoma. Explore career paths, benefits, and how to apply.',
};

export default function EmploymentPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <CherokeeText srLabel="Employment in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎠᏓᏅᏙᏗ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-4">
          Employment
        </h1>
        <p className="text-cn-muted text-lg max-w-2xl">
          The Cherokee Nation is the largest employer in northeastern Oklahoma,
          with over 14,000 employees across tribal government, healthcare,
          education, and Cherokee Nation Businesses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-cn-forest text-cn-white rounded-lg p-6">
          <h2 className="font-display text-xl font-bold mb-3">Tribal Government Jobs</h2>
          <p className="text-cn-forest-light text-sm mb-4">
            Work directly for the Cherokee Nation in health services, education,
            law enforcement, cultural programs, and more.
          </p>
          <Button asChild variant="secondary">
            <a
              href="https://jobs.cherokee.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Search Open Positions
            </a>
          </Button>
        </div>

        <div className="bg-cn-gold-light rounded-lg p-6 border border-cn-gold/30">
          <h2 className="font-display text-xl font-bold text-cn-ink mb-3">Cherokee Nation Businesses</h2>
          <p className="text-cn-muted text-sm mb-4">
            Explore careers with Cherokee Nation Businesses — hospitality,
            gaming, technology, manufacturing, and federal services.
          </p>
          <Button asChild variant="primary">
            <a
              href="https://cnb.cherokee.org/careers"
              target="_blank"
              rel="noopener noreferrer"
            >
              CNB Careers
            </a>
          </Button>
        </div>
      </div>

      <section className="bg-cn-forest-light rounded-lg p-8">
        <h2 className="font-display text-2xl font-bold text-cn-ink mb-4">
          Benefits of Working for the Cherokee Nation
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-cn-ink">
          {[
            'Competitive salaries and wages',
            'Comprehensive health insurance',
            'Cherokee citizen hiring preference',
            'Retirement/401(k) plans',
            'Paid holidays and leave',
            'Education assistance programs',
            'Professional development',
            'Mission-driven work',
          ].map((benefit) => (
            <li key={benefit} className="flex items-start gap-2">
              <span className="text-cn-forest font-bold" aria-hidden="true">✓</span>
              {benefit}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
