import type { Metadata } from 'next';
import Link from 'next/link';
import { getNewsItems } from '@/lib/monday/client';
import { NewsGrid } from '@/components/news/NewsGrid';
import { CherokeeText } from '@/components/CherokeeText';
import type { NewsCategory } from '@/lib/monday/types';

export const metadata: Metadata = {
  title: 'News & Announcements',
  description:
    'Latest news and announcements from the Cherokee Nation — government updates, cultural events, health services, and community stories.',
};

const CATEGORIES: NewsCategory[] = [
  'Education',
  'Culture',
  'Government',
  'Health',
  'Infrastructure',
];

const ITEMS_PER_PAGE = 12;

interface NewsPageProps {
  searchParams: Promise<{
    category?: string;
    page?: string;
  }>;
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const params = await searchParams;
  const categoryFilter = CATEGORIES.find((c) => c === params.category) ?? null;
  const currentPage = Math.max(1, parseInt(params.page ?? '1', 10));

  // Fetch enough items to paginate client-side (no cursor pagination needed at this scale)
  const allItems = await getNewsItems(100);
  const filtered = categoryFilter
    ? allItems.filter((item) => item.category === categoryFilter)
    : allItems;

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const pageItems = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-8">
        <CherokeeText srLabel="News and Announcements in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᎠᏏᏉᏯ ᎠᎾᎵᏍᏔᏅᎢ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink">
          News &amp; Announcements
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Sidebar — category filter */}
        <aside aria-label="Filter by category" className="lg:w-48 shrink-0">
          <h2 className="font-semibold text-sm text-cn-muted uppercase tracking-wider mb-3">
            Category
          </h2>
          <ul role="list" className="space-y-1">
            <li>
              <Link
                href="/news"
                className={`block px-3 py-2 rounded text-sm font-semibold transition-colors ${
                  !categoryFilter
                    ? 'bg-cn-forest text-white'
                    : 'text-cn-ink hover:bg-cn-forest-light'
                }`}
              >
                All News
              </Link>
            </li>
            {CATEGORIES.map((cat) => (
              <li key={cat}>
                <Link
                  href={`/news?category=${cat}`}
                  className={`block px-3 py-2 rounded text-sm font-semibold transition-colors ${
                    categoryFilter === cat
                      ? 'bg-cn-forest text-white'
                      : 'text-cn-ink hover:bg-cn-forest-light'
                  }`}
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-6">
            <p className="text-cn-muted text-sm">
              {filtered.length} article{filtered.length !== 1 ? 's' : ''}
              {categoryFilter && ` in ${categoryFilter}`}
            </p>
          </div>

          <NewsGrid items={pageItems} />

          {/* Pagination */}
          {totalPages > 1 && (
            <nav aria-label="News pagination" className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <Link
                  key={page}
                  href={`/news?${categoryFilter ? `category=${categoryFilter}&` : ''}page=${page}`}
                  aria-current={page === currentPage ? 'page' : undefined}
                  className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
                    page === currentPage
                      ? 'bg-cn-forest text-white'
                      : 'bg-white border border-gray-200 text-cn-ink hover:bg-cn-forest-light'
                  }`}
                >
                  {page}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
