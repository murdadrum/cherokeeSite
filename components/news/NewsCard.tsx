import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import type { NewsItem, NewsCategory } from '@/lib/monday/types';

interface NewsCardProps {
  item: NewsItem;
}

const categoryBadgeVariant: Record<NewsCategory, React.ComponentProps<typeof Badge>['variant']> = {
  Government:    'Government',
  Culture:       'Culture',
  Health:        'Health',
  Education:     'Education',
  Infrastructure:'Infrastructure',
};

export function NewsCard({ item }: NewsCardProps) {
  return (
    <Card hover className="flex flex-col h-full">
      {item.imageUrl && (
        <div className="relative aspect-[16/9] bg-cn-forest-light">
          <Image
            src={item.imageUrl}
            alt={item.headline}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Badge variant={categoryBadgeVariant[item.category]}>
            {item.category}
          </Badge>
          <time
            dateTime={item.publishDate.toISOString()}
            className="text-xs text-cn-muted"
          >
            {format(item.publishDate, 'MMMM d, yyyy')}
          </time>
        </div>
        <h3 className="font-display text-lg font-bold text-cn-ink mb-2 leading-snug">
          <Link
            href={`/news/${item.id}`}
            className="hover:text-cn-forest transition-colors"
          >
            {item.headline}
          </Link>
        </h3>
        {item.excerpt && (
          <p className="text-cn-muted text-sm leading-relaxed flex-1">
            {item.excerpt}
          </p>
        )}
        <Link
          href={`/news/${item.id}`}
          className="mt-4 text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors inline-flex items-center gap-1"
          aria-label={`Read more: ${item.headline}`}
        >
          Read more <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Card>
  );
}
