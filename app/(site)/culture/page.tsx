import type { Metadata } from 'next';
import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';

export const metadata: Metadata = {
  title: 'Culture & Heritage',
  description:
    'Explore Cherokee Nation culture — language revitalization, history, arts, traditions, and the stories of our people.',
};

const CULTURE_SECTIONS = [
  {
    title: 'Cherokee Language',
    titleChr: 'ᎠᏂᎩᏚᏩᎩ ᎧᏃᎮᏛ',
    href: '/services/language',
    description:
      'The Cherokee syllabary, created by Sequoyah in 1821, is one of the greatest intellectual achievements in history. Explore language classes, the immersion school, and digital resources for learners.',
    icon: '🗣️',
  },
  {
    title: 'History & Heritage',
    titleChr: 'ᎠᏂᎩᏚᏩᎩ ᎠᏏᏉᏯ',
    href: '/culture/history',
    description:
      'From the ancient homeland of the Southern Appalachians to modern-day Oklahoma, discover the resilience and continuity of the Cherokee people across generations.',
    icon: '📜',
  },
  {
    title: 'Arts & Crafts',
    titleChr: 'ᎠᏂᎩᏚᏩᎩ ᎡᏍᏓᏗ',
    href: '/culture/arts',
    description:
      'Cherokee artisans create beautiful baskets, beadwork, pottery, and regalia. Explore the Cherokee Arts Center and discover traditional and contemporary Cherokee art.',
    icon: '🎨',
  },
  {
    title: 'Ceremonies & Traditions',
    titleChr: 'ᎠᏂᎩᏚᏩᎩ ᏗᎵᏍᏓᎢᏗᏍᏗ',
    href: '/culture/traditions',
    description:
      'Stomp dances, stickball games, and seasonal ceremonies connect Cherokee citizens to ancestral traditions. Learn about our living cultural practices.',
    icon: '🥁',
  },
];

export default function CulturePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-10">
        <CherokeeText srLabel="Culture and Heritage in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎠᏂᎩᏚᏩᎩ ᎠᎦᏎᏍᏗ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-4">
          Culture &amp; Heritage
        </h1>
        <p className="text-cn-muted text-lg max-w-2xl">
          The Cherokee Nation is committed to preserving and strengthening our
          language, traditions, and cultural identity — for this generation and
          the next seven to come.
        </p>
      </div>

      {/* Osiyo section — the one place outside the hero we use this greeting */}
      <div className="bg-cn-earth rounded-lg p-8 text-cn-white mb-10">
        <CherokeeText srLabel="Osiyo — Cherokee greeting" className="text-cn-gold text-4xl block mb-2">
          ᎣᏏᏲ
        </CherokeeText>
        <p className="text-cn-white/90 text-lg">
          &ldquo;Osiyo&rdquo; is our greeting — it means more than hello. It
          carries the spirit of warmth, connection, and belonging that defines
          what it means to be Cherokee.
        </p>
      </div>

      {/* Culture sections grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CULTURE_SECTIONS.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="flex flex-col p-6 rounded-lg bg-white border border-gray-100 hover:border-cn-earth hover:shadow-md transition-all group"
          >
            <span className="text-3xl mb-3" aria-hidden="true">{section.icon}</span>
            <h2 className="font-display font-bold text-cn-ink group-hover:text-cn-earth mb-1">
              {section.title}
            </h2>
            <CherokeeText srLabel={`${section.title} in Cherokee`} className="text-xs text-cn-muted block mb-3">
              {section.titleChr}
            </CherokeeText>
            <p className="text-sm text-cn-muted leading-relaxed">{section.description}</p>
          </Link>
        ))}
      </div>

      {/* OsiyoTV feature */}
      <section className="mt-12 bg-cn-forest-light rounded-lg p-8">
        <div className="flex items-start gap-4">
          <span className="text-4xl" aria-hidden="true">📺</span>
          <div>
            <h2 className="font-display text-2xl font-bold text-cn-ink mb-2">OsiyoTV</h2>
            <p className="text-cn-muted mb-4">
              OsiyoTV is the Cherokee Nation&apos;s digital television network,
              featuring documentaries, language lessons, cultural programs, and
              stories from Cherokee communities around the world.
            </p>
            <a
              href="https://osiyotv.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors"
            >
              Watch on OsiyoTV.com →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
