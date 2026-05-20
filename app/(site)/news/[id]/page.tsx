import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { format } from 'date-fns';
import { getNewsItems, getNewsById } from '@/lib/monday/client';
import { Badge } from '@/components/ui/Badge';
import type { NewsCategory } from '@/lib/monday/types';

const categoryBadgeVariant: Record<NewsCategory, React.ComponentProps<typeof Badge>['variant']> = {
  Government:    'Government',
  Culture:       'Culture',
  Health:        'Health',
  Education:     'Education',
  Infrastructure:'Infrastructure',
};

interface NewsArticlePageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const items = await getNewsItems(100);
  return items.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: NewsArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const item = await getNewsById(id);
  if (!item) return { title: 'Article Not Found' };

  return {
    title: item.headline,
    description: item.excerpt,
    openGraph: {
      title: item.headline,
      description: item.excerpt,
      ...(item.imageUrl && { images: [{ url: item.imageUrl }] }),
    },
  };
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { id } = await params;
  const item = await getNewsById(id);

  if (!item || item.status !== 'Published') {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cn-muted">
        <ol className="flex items-center gap-2" role="list">
          <li>
            <Link href="/" className="hover:text-cn-forest transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/news" className="hover:text-cn-forest transition-colors">
              News
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-cn-ink font-medium truncate max-w-xs" aria-current="page">
            {item.headline}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={categoryBadgeVariant[item.category]}>
            {item.category}
          </Badge>
          <time
            dateTime={item.publishDate.toISOString()}
            className="text-sm text-cn-muted"
          >
            {format(item.publishDate, 'MMMM d, yyyy')}
          </time>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-cn-ink leading-tight mb-4">
          {item.headline}
        </h1>
        {item.excerpt && (
          <p className="text-lg text-cn-muted leading-relaxed">
            {item.excerpt}
          </p>
        )}
      </header>

      {/* Hero image */}
      {item.imageUrl && (
        <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-8 bg-cn-forest-light">
          <Image
            src={item.imageUrl}
            alt={`Image for article: ${item.headline}`}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
            priority
          />
        </div>
      )}

      {/* Body — Markdown rendered as plain text for now */}
      {/* TODO Phase 4: wire up next-mdx-remote for full Markdown rendering */}
      <div className="prose prose-lg max-w-none font-body text-cn-ink leading-relaxed whitespace-pre-wrap">
        {item.body}
      </div>

      {/* Back link */}
      <div className="mt-12 pt-6 border-t border-gray-100">
        <Link
          href="/news"
          className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors inline-flex items-center gap-1"
        >
          <span aria-hidden="true">←</span> Back to News
        </Link>
      </div>
    </article>
  );
}
