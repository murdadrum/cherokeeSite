import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SERVICES } from '@/lib/services';
import { CherokeeText } from '@/components/CherokeeText';
import { Badge } from '@/components/ui/Badge';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((svc) => ({ slug: svc.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);
  if (!svc) return { title: 'Service Not Found' };
  return {
    title: svc.name,
    description: svc.description,
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const svc = SERVICES.find((s) => s.slug === slug);

  if (!svc) notFound();

  const categoryBadge: Record<string, React.ComponentProps<typeof Badge>['variant']> = {
    Health:         'Health',
    Education:      'Education',
    Government:     'Government',
    Culture:        'Culture',
    Community:      'Community',
    Infrastructure: 'Infrastructure',
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cn-muted">
        <ol className="flex items-center gap-2" role="list">
          <li>
            <Link href="/" className="hover:text-cn-forest transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/services" className="hover:text-cn-forest transition-colors">Services</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-cn-ink font-medium" aria-current="page">{svc.name}</li>
        </ol>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl" aria-hidden="true">{svc.icon}</span>
          <Badge variant={categoryBadge[svc.category]}>{svc.category}</Badge>
        </div>
        <h1 className="font-display text-4xl font-bold text-cn-ink mb-1">
          {svc.name}
        </h1>
        <CherokeeText srLabel={`${svc.name} in Cherokee`} className="text-cn-gold-dark text-base block mb-4">
          {svc.nameChr}
        </CherokeeText>
        <p className="text-cn-muted text-lg">{svc.description}</p>
      </header>

      {/* Placeholder for service-specific content */}
      <div className="bg-cn-forest-light rounded-lg p-6 text-center">
        <p className="text-cn-forest font-semibold mb-2">
          For more information or to access this service, contact Cherokee Nation directly.
        </p>
        <p className="text-sm text-cn-muted">
          Call{' '}
          <a href="tel:+19184536500" className="font-semibold text-cn-forest hover:underline">
            (918) 453-6500
          </a>{' '}
          or visit{' '}
          <a
            href="https://gadugi.cherokee.org"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-cn-forest hover:underline"
          >
            Gadugi Portal
          </a>
          .
        </p>
      </div>

      <div className="mt-10 pt-6 border-t border-gray-100">
        <Link
          href="/services"
          className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors inline-flex items-center gap-1"
        >
          <span aria-hidden="true">←</span> All Services
        </Link>
      </div>
    </div>
  );
}
