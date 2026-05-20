import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { format } from 'date-fns';
import { getAllEvents } from '@/lib/monday/client';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { EventCategory } from '@/lib/monday/types';

const categoryBadgeVariant: Record<EventCategory, React.ComponentProps<typeof Badge>['variant']> = {
  Cultural:   'Culture',
  Government: 'Government',
  Health:     'Health',
  Community:  'Community',
};

interface EventPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const events = await getAllEvents();
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { id } = await params;
  const events = await getAllEvents();
  const event = events.find((e) => e.id === id);
  if (!event) return { title: 'Event Not Found' };

  return {
    title: event.title,
    description: `${event.title} on ${format(event.eventDate, 'MMMM d, yyyy')} at ${event.location}`,
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { id } = await params;
  const events = await getAllEvents();
  const event = events.find((e) => e.id === id);

  if (!event || event.status === 'Draft') {
    notFound();
  }

  const isPast = event.status === 'Past' || event.eventDate < new Date();

  return (
    <article className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6 text-sm text-cn-muted">
        <ol className="flex items-center gap-2" role="list">
          <li>
            <Link href="/" className="hover:text-cn-forest transition-colors">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/events" className="hover:text-cn-forest transition-colors">Events</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-cn-ink font-medium truncate max-w-xs" aria-current="page">
            {event.title}
          </li>
        </ol>
      </nav>

      <header className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={categoryBadgeVariant[event.category]}>
            {event.category}
          </Badge>
          {isPast && <Badge variant="default">Past Event</Badge>}
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-cn-ink mb-6">
          {event.title}
        </h1>

        <dl className="space-y-3">
          <div className="flex gap-3">
            <dt className="text-sm font-semibold text-cn-muted w-20 shrink-0">Date</dt>
            <dd>
              <time dateTime={event.eventDate.toISOString()} className="text-cn-gold-dark font-semibold">
                {format(event.eventDate, 'EEEE, MMMM d, yyyy')}
              </time>
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-sm font-semibold text-cn-muted w-20 shrink-0">Time</dt>
            <dd className="text-cn-ink">
              {format(event.eventDate, 'h:mm a')} CDT
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="text-sm font-semibold text-cn-muted w-20 shrink-0">Location</dt>
            <dd className="text-cn-ink">{event.location}</dd>
          </div>
        </dl>
      </header>

      {event.rsvpUrl && !isPast && (
        <div className="mb-8">
          <Button asChild size="lg">
            <a
              href={event.rsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`RSVP for ${event.title} (opens in new tab)`}
            >
              RSVP for This Event
            </a>
          </Button>
        </div>
      )}

      <div className="mt-10 pt-6 border-t border-gray-100">
        <Link
          href="/events"
          className="text-sm font-semibold text-cn-forest hover:text-cn-forest-mid transition-colors inline-flex items-center gap-1"
        >
          <span aria-hidden="true">←</span> Back to Events
        </Link>
      </div>
    </article>
  );
}
