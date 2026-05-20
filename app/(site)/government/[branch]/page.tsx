import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';

const BRANCHES = {
  executive: {
    name: 'Executive Branch',
    nameChr: 'ᏧᏂᎸᏫᏍᏓᏁᏗ',
    description:
      'The Principal Chief and Deputy Principal Chief lead the Cherokee Nation Executive Branch. They are elected by Cherokee Nation citizens to four-year terms and are responsible for overseeing the executive agencies and departments that serve Cherokee citizens.',
    leaders: [
      { title: 'Principal Chief', name: 'Chuck Hoskin Jr.' },
      { title: 'Deputy Principal Chief', name: 'Bryan Warner' },
    ],
  },
  legislative: {
    name: 'Tribal Council',
    nameChr: 'ᏓᏂᏣᏅ ᏧᏂᎸᏫᏍᏓᏁᏗ',
    description:
      'The 17-member Tribal Council serves as the Legislative Branch of the Cherokee Nation government. Council members represent 9 geographic districts within the Cherokee Nation Reservation area plus additional districts representing Cherokee citizens residing outside the jurisdiction.',
    leaders: [],
  },
  judicial: {
    name: 'Judicial Branch',
    nameChr: 'ᏗᏎᏍᏗ ᏧᏂᎸᏫᏍᏓᏁᏗ',
    description:
      'The Cherokee Nation Judicial Branch includes the Supreme Court, District Court, and Drug Court. The judiciary operates independently to interpret Cherokee laws and the Cherokee Constitution, ensuring justice for all citizens under tribal sovereignty.',
    leaders: [],
  },
} as const;

type BranchSlug = keyof typeof BRANCHES;

interface BranchPageProps {
  params: Promise<{ branch: string }>;
}

export function generateStaticParams() {
  return Object.keys(BRANCHES).map((branch) => ({ branch }));
}

export async function generateMetadata({ params }: BranchPageProps): Promise<Metadata> {
  const { branch } = await params;
  if (!(branch in BRANCHES)) return { title: 'Not Found' };
  const data = BRANCHES[branch as BranchSlug];
  return { title: data.name };
}

export default async function BranchPage({ params }: BranchPageProps) {
  const { branch } = await params;

  if (!(branch in BRANCHES)) notFound();

  const data = BRANCHES[branch as BranchSlug];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cn-muted">
        <ol className="flex items-center gap-2" role="list">
          <li>
            <Link href="/" className="hover:text-cn-forest transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/government" className="hover:text-cn-forest transition-colors">Government</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-cn-ink font-medium" aria-current="page">{data.name}</li>
        </ol>
      </nav>

      <h1 className="font-display text-4xl font-bold text-cn-ink mb-1">
        {data.name}
      </h1>
      <CherokeeText srLabel={`${data.name} in Cherokee`} className="text-cn-gold-dark text-base block mb-6">
        {data.nameChr}
      </CherokeeText>

      <p className="text-cn-muted text-lg leading-relaxed mb-8">
        {data.description}
      </p>

      {data.leaders.length > 0 && (
        <section className="mb-8">
          <h2 className="font-display text-xl font-bold text-cn-ink mb-4">Leadership</h2>
          <ul role="list" className="space-y-3">
            {data.leaders.map((leader) => (
              <li key={leader.title} className="flex gap-4 p-4 rounded-lg bg-cn-forest-light">
                <div>
                  <p className="text-sm text-cn-forest font-semibold">{leader.title}</p>
                  <p className="font-display font-bold text-cn-ink">{leader.name}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 pt-6 border-t border-gray-100">
        <Link
          href="/government"
          className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors inline-flex items-center gap-1"
        >
          <span aria-hidden="true">←</span> Our Government
        </Link>
      </div>
    </div>
  );
}
