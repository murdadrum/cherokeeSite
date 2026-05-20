import Link from 'next/link';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/Badge';
import type { CalendarEvent, EventCategory } from '@/lib/monday/types';

interface EventCardProps {
  event: CalendarEvent;
  compact?: boolean;
}

const categoryBadgeVariant: Record<EventCategory, React.ComponentProps<typeof Badge>['variant']> = {
  Cultural:   'Culture',
  Government: 'Government',
  Health:     'Health',
  Community:  'Community',
};

export function EventCard({ event, compact = false }: EventCardProps) {
  if (compact) {
    return (
      <li className="py-3 border-b border-gray-100 last:border-0">
        <Link href={`/events/${event.id}`} className="group block hover:text-cn-forest transition-colors">
          <time
            dateTime={event.eventDate.toISOString()}
            className="text-xs text-cn-gold-dark font-semibold block mb-0.5"
          >
            {format(event.eventDate, 'MMMM d, yyyy · h:mm a')}
          </time>
          <span className="text-sm font-semibold text-cn-ink group-hover:text-cn-forest">
            {event.title}
          </span>
          <span className="text-xs text-cn-muted block mt-0.5">{event.location}</span>
        </Link>
      </li>
    );
  }

  return (
    <article className="bg-white rounded-lg border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 mb-3">
        <Badge variant={categoryBadgeVariant[event.category]}>
          {event.category}
        </Badge>
        {event.status === 'Past' && (
          <Badge variant="default">Past</Badge>
        )}
      </div>
      <h3 className="font-display text-lg font-bold text-cn-ink mb-2 leading-snug">
        <Link href={`/events/${event.id}`} className="hover:text-cn-forest transition-colors">
          {event.title}
        </Link>
      </h3>
      <time
        dateTime={event.eventDate.toISOString()}
        className="text-sm text-cn-gold-dark font-semibold block mb-1"
      >
        {format(event.eventDate, 'EEEE, MMMM d, yyyy · h:mm a')}
      </time>
      <p className="text-sm text-cn-muted mb-3">{event.location}</p>
      {event.rsvpUrl && (
        <a
          href={event.rsvpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-semibold text-cn-sky hover:underline"
          aria-label={`RSVP for ${event.title} (opens in new tab)`}
        >
          RSVP →
        </a>
      )}
    </article>
  );
}
