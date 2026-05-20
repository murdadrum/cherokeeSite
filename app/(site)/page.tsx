import type { Metadata } from 'next';
import { Hero } from '@/components/layout/Hero';
import { QuickLinks } from '@/components/layout/QuickLinks';
import { NewsFeed } from '@/components/news/NewsFeed';
import { EventBanner } from '@/components/events/EventBanner';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cherokee Nation — Official Website',
  description:
    'The official website of the Cherokee Nation, serving over 450,000 citizens with government services, news, cultural resources, and more.',
};

const BRANDED_PROPERTIES = [
  {
    name: 'OsiyoTV',
    description: 'Cherokee Nation Television',
    href: 'https://osiyotv.com',
  },
  {
    name: 'Cherokee Phoenix',
    description: 'Cherokee Nation Newspaper',
    href: 'https://cherokeephoenix.org',
  },
  {
    name: 'Cherokee Film',
    description: 'Film & Media Production',
    href: 'https://cherokeefilm.com',
  },
  {
    name: 'Anadisgoi',
    description: 'Community Blog',
    href: 'https://anadisgoi.com',
  },
];

export default async function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <Hero />

      {/* 2. Quick Links */}
      <QuickLinks />

      {/* 3. News + Events grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* News feed takes 2/3 */}
          <div className="lg:col-span-2">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="font-display text-2xl font-bold text-cn-ink">
                What&apos;s Happening
              </h2>
              <Link
                href="/news"
                className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors"
              >
                All news →
              </Link>
            </div>
            <NewsFeed limit={3} featured />
          </div>

          {/* Events sidebar takes 1/3 */}
          <div className="lg:col-span-1">
            <EventBanner />
          </div>
        </div>
      </section>

      {/* 4. Branded properties strip */}
      <section
        aria-label="Cherokee Nation media properties"
        className="bg-cn-forest-light border-t border-cn-forest/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h2 className="font-display text-lg font-bold text-cn-forest mb-6 text-center">
            Cherokee Nation Media &amp; Communications
          </h2>
          <ul
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            role="list"
          >
            {BRANDED_PROPERTIES.map((prop) => (
              <li key={prop.name}>
                <a
                  href={prop.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center text-center p-4 rounded-lg bg-white border border-cn-forest/10 hover:border-cn-forest hover:shadow-sm transition-all group"
                  aria-label={`${prop.name} — ${prop.description} (opens in new tab)`}
                >
                  <span className="font-display font-bold text-cn-forest group-hover:text-cn-forest-mid">
                    {prop.name}
                  </span>
                  <span className="text-xs text-cn-muted mt-1">{prop.description}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
