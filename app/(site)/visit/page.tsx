import type { Metadata } from 'next';
import { CherokeeText } from '@/components/CherokeeText';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Visit Us',
  description:
    'Plan your visit to Cherokee Nation — the Cherokee Heritage Center, Cultural Grounds, gift shop, and our communities in northeastern Oklahoma.',
};

const ATTRACTIONS = [
  {
    name: 'Cherokee Heritage Center',
    description:
      'Explore 10,000 years of Cherokee history at the Heritage Center in Park Hill, Oklahoma. Home to the Ancient Village, Adams Corner Rural Village, and the Cherokee National Museum.',
    address: '21192 S Keeler Dr, Park Hill, OK 74451',
    hours: 'Mon–Sat 10am–5pm, Sun 12pm–5pm',
    href: 'https://cherokeeheritagecenter.org',
    icon: '🏛️',
  },
  {
    name: 'Cherokee Cultural Grounds',
    description:
      'The heart of Cherokee cultural events, including the National Holiday celebration, stomp dances, stickball games, and seasonal ceremonies.',
    address: 'Park Hill, OK 74451',
    hours: 'Open during events — check the events calendar',
    href: '/events',
    icon: '🌿',
  },
  {
    name: 'Cherokee Gift Shop',
    description:
      'Browse authentic Cherokee crafts, art, books, and gifts. Support Cherokee Nation artisans and take a piece of Cherokee culture home with you.',
    address: '101 S Water Ave, Tahlequah, OK 74464',
    hours: 'Mon–Fri 8am–5pm',
    href: 'https://cherokee.org/gift-shop',
    icon: '🎁',
  },
  {
    name: 'Tahlequah — Cherokee Nation Capital',
    description:
      'Visit Tahlequah, the historic capital of the Cherokee Nation. Explore the Cherokee National Capitol building, the Cherokee National Supreme Court, and downtown Tahlequah.',
    address: 'Tahlequah, OK 74464',
    hours: 'Always open',
    href: null,
    icon: '🏛️',
  },
];

export default function VisitPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <CherokeeText srLabel="Visit Us in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎾᏍᎩᎾᎢ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-4">
          Visit Cherokee Nation
        </h1>
        <p className="text-cn-muted text-lg max-w-2xl">
          Experience Cherokee history, culture, and community in northeastern
          Oklahoma — the heart of the Cherokee Nation.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {ATTRACTIONS.map((place) => {
          const isExternal = place.href?.startsWith('http');
          return (
            <div key={place.name} className="bg-white rounded-lg border border-gray-100 p-6">
              <span className="text-3xl block mb-3" aria-hidden="true">{place.icon}</span>
              <h2 className="font-display font-bold text-cn-ink text-xl mb-2">
                {place.name}
              </h2>
              <p className="text-sm text-cn-muted leading-relaxed mb-4">
                {place.description}
              </p>
              <dl className="space-y-1 text-sm mb-4">
                <div className="flex gap-2">
                  <dt className="font-semibold text-cn-ink shrink-0">Address:</dt>
                  <dd className="text-cn-muted">{place.address}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-cn-ink shrink-0">Hours:</dt>
                  <dd className="text-cn-muted">{place.hours}</dd>
                </div>
              </dl>
              {place.href && (
                isExternal ? (
                  <a
                    href={place.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors"
                  >
                    Learn more →
                  </a>
                ) : (
                  <Link
                    href={place.href}
                    className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors"
                  >
                    View events →
                  </Link>
                )
              )}
            </div>
          );
        })}
      </div>

      {/* Getting here */}
      <section className="bg-cn-forest-light rounded-lg p-8">
        <h2 className="font-display text-2xl font-bold text-cn-ink mb-3">
          Getting Here
        </h2>
        <p className="text-cn-muted mb-4">
          Tahlequah, Oklahoma is located approximately 65 miles southeast of
          Tulsa and 75 miles east of Oklahoma City. The Cherokee Nation
          Reservation spans 14 counties in northeastern Oklahoma.
        </p>
        <Button asChild variant="secondary">
          <a
            href="https://maps.google.com/?q=Tahlequah+OK"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open in Google Maps
          </a>
        </Button>
      </section>
    </div>
  );
}
