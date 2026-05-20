import type { Metadata } from 'next';
import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';

export const metadata: Metadata = {
  title: 'Our Government',
  description:
    'Learn about the three branches of Cherokee Nation government — Executive, Legislative, and Judicial — and how we serve our citizens.',
};

const BRANCHES = [
  {
    slug: 'executive',
    name: 'Executive Branch',
    nameChr: 'ᏧᏂᎸᏫᏍᏓᏁᏗ',
    icon: '🏛️',
    description:
      'The Principal Chief and Deputy Principal Chief lead the Executive Branch, overseeing operations and policy of the Cherokee Nation.',
  },
  {
    slug: 'legislative',
    name: 'Tribal Council',
    nameChr: 'ᏓᏂᏣᏅ ᏧᏂᎸᏫᏍᏓᏁᏗ',
    icon: '⚖️',
    description:
      'The 17-member Tribal Council serves as the Legislative Branch, representing Cherokee citizens in 9 districts and 3 districts for citizens outside the jurisdiction.',
  },
  {
    slug: 'judicial',
    name: 'Judicial Branch',
    nameChr: 'ᏗᏎᏍᏗ ᏧᏂᎸᏫᏍᏓᏁᏗ',
    icon: '🔨',
    description:
      'The Cherokee Nation Judicial Branch includes the Supreme Court, District Court, and Drug Court, ensuring justice under Cherokee law.',
  },
];

export default function GovernmentPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <CherokeeText srLabel="Our Government in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎠᏂᎩᏚᏩᎩ ᏧᏂᎸᏫᏍᏓᏁᏗ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-4">
          Our Government
        </h1>
        <p className="text-cn-muted text-lg max-w-2xl">
          The Cherokee Nation operates under a constitutional government with
          three separate branches — committed to sovereignty, self-determination,
          and service to our citizens.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {BRANCHES.map((branch) => (
          <Link
            key={branch.slug}
            href={`/government/${branch.slug}`}
            className="flex flex-col p-6 rounded-lg bg-white border border-gray-100 hover:border-cn-forest hover:shadow-md transition-all group"
          >
            <span className="text-3xl mb-3" aria-hidden="true">{branch.icon}</span>
            <h2 className="font-display font-bold text-cn-ink group-hover:text-cn-forest mb-1">
              {branch.name}
            </h2>
            <CherokeeText srLabel={`${branch.name} in Cherokee`} className="text-xs text-cn-muted block mb-3">
              {branch.nameChr}
            </CherokeeText>
            <p className="text-sm text-cn-muted leading-relaxed">{branch.description}</p>
          </Link>
        ))}
      </div>

      <section className="bg-cn-forest rounded-lg p-8 text-cn-white">
        <h2 className="font-display text-2xl font-bold mb-3">
          Cherokee Nation Constitution
        </h2>
        <p className="text-cn-forest-light mb-4">
          The Cherokee Nation Constitution, adopted in 1976 and amended in 2003,
          is the foundational document of Cherokee sovereignty and self-governance.
        </p>
        <a
          href="https://www.cherokee.org/our-government/constitution/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-cn-gold font-semibold hover:text-cn-gold-light transition-colors"
        >
          Read the Constitution →
        </a>
      </section>
    </div>
  );
}
