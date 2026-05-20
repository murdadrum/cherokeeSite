import { getFeaturedNews, getNewsItems } from '@/lib/monday/client';
import { NewsCard } from './NewsCard';
import type { NewsCategory } from '@/lib/monday/types';

interface NewsFeedProps {
  limit?: number;
  featured?: boolean;
  category?: NewsCategory;
}

export async function NewsFeed({
  limit = 3,
  featured = false,
  category,
}: NewsFeedProps) {
  const items = featured
    ? await getFeaturedNews(limit)
    : await getNewsItems(limit);

  const filtered = category
    ? items.filter((item) => item.category === category)
    : items;

  if (filtered.length === 0) {
    return (
      <p className="text-cn-muted text-center py-8">
        No news items available at this time.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filtered.map((item) => (
        <NewsCard key={item.id} item={item} />
      ))}
    </div>
  );
}
