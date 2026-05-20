import Link from 'next/link';
import { getUpcomingEvents } from '@/lib/monday/client';
import { EventCard } from './EventCard';

export async function EventBanner() {
  const events = await getUpcomingEvents(5);

  return (
    <aside
      aria-label="Upcoming events"
      className="bg-cn-gold-light rounded-lg border border-cn-gold/30 p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl font-bold text-cn-ink">
          Upcoming Events
        </h2>
        <Link
          href="/events"
          className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors"
        >
          View all →
        </Link>
      </div>

      {events.length === 0 ? (
        <p className="text-cn-muted text-sm">No upcoming events at this time.</p>
      ) : (
        <ul role="list" className="divide-y divide-cn-gold/20">
          {events.map((event) => (
            <EventCard key={event.id} event={event} compact />
          ))}
        </ul>
      )}
    </aside>
  );
}
