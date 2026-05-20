import type { Metadata } from 'next';
import { getAllEvents } from '@/lib/monday/client';
import { EventCard } from '@/components/events/EventCard';
import { CherokeeText } from '@/components/CherokeeText';
import { format } from 'date-fns';

export const metadata: Metadata = {
  title: 'Events',
  description:
    'Upcoming Cherokee Nation events — cultural gatherings, government meetings, health fairs, and community celebrations.',
};

export default async function EventsPage() {
  const events = await getAllEvents();

  // Group events by month
  const grouped = events.reduce<Record<string, typeof events>>((acc, event) => {
    const key = format(event.eventDate, 'MMMM yyyy');
    const existing = acc[key];
    if (existing) {
      existing.push(event);
    } else {
      acc[key] = [event];
    }
    return acc;
  }, {});

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Page header */}
      <div className="mb-8">
        <CherokeeText srLabel="Events in Cherokee" className="text-cn-gold text-sm block mb-1">
          ᏗᎵᏍᏓᎢᏗᏍᏗ
        </CherokeeText>
        <h1 className="font-display text-4xl font-bold text-cn-ink">
          Events Calendar
        </h1>
      </div>

      {events.length === 0 ? (
        <p className="text-cn-muted text-center py-12">
          No upcoming events at this time. Check back soon.
        </p>
      ) : (
        <div className="space-y-10">
          {Object.entries(grouped).map(([month, monthEvents]) => (
            <section key={month} aria-label={`Events in ${month}`}>
              <h2 className="font-display text-xl font-bold text-cn-forest mb-4 pb-2 border-b border-cn-forest/20">
                {month}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {monthEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
