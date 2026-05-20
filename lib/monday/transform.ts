import type {
  MondayItem,
  MondayColumnValue,
  NewsItem,
  NewsCategory,
  NewsStatus,
  CalendarEvent,
  EventCategory,
  EventStatus,
  Alert,
  AlertPriority,
  AlertStatus,
} from './types';

function getColumnValue(
  columns: MondayColumnValue[],
  id: string
): MondayColumnValue | undefined {
  return columns.find((c) => c.id === id);
}

function getText(columns: MondayColumnValue[], id: string): string {
  return getColumnValue(columns, id)?.text ?? '';
}

function parseJsonValue<T>(columns: MondayColumnValue[], id: string): T | null {
  const raw = getColumnValue(columns, id)?.value;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function parseDate(columns: MondayColumnValue[], id: string): Date {
  const text = getText(columns, id);
  if (!text) return new Date(0);
  const parsed = new Date(text);
  return isNaN(parsed.getTime()) ? new Date(0) : parsed;
}

function parseOptionalDate(columns: MondayColumnValue[], id: string): Date | null {
  const text = getText(columns, id);
  if (!text) return null;
  const parsed = new Date(text);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function parseCheckbox(columns: MondayColumnValue[], id: string): boolean {
  const text = getText(columns, id).toLowerCase();
  return text === 'v' || text === 'true' || text === 'checked';
}

const NEWS_CATEGORIES: Set<NewsCategory> = new Set([
  'Education',
  'Culture',
  'Government',
  'Health',
  'Infrastructure',
]);

const NEWS_STATUSES: Set<NewsStatus> = new Set([
  'Draft',
  'Review',
  'Published',
  'Archived',
]);

const EVENT_CATEGORIES: Set<EventCategory> = new Set([
  'Cultural',
  'Government',
  'Health',
  'Community',
]);

const EVENT_STATUSES: Set<EventStatus> = new Set(['Draft', 'Published', 'Past']);

const ALERT_PRIORITIES: Set<AlertPriority> = new Set([
  'Info',
  'Warning',
  'Emergency',
]);

const ALERT_STATUSES: Set<AlertStatus> = new Set(['Active', 'Dismissed']);

export function transformNewsItem(item: MondayItem): NewsItem {
  const cols = item.column_values;
  const rawCategory = getText(cols, 'category');
  const rawStatus = getText(cols, 'status');

  return {
    id: item.id,
    headline: item.name,
    category: NEWS_CATEGORIES.has(rawCategory as NewsCategory)
      ? (rawCategory as NewsCategory)
      : 'Government',
    publishDate: parseDate(cols, 'publish_date'),
    imageUrl: getText(cols, 'image_url') || null,
    body: getText(cols, 'body'),
    excerpt: getText(cols, 'excerpt'),
    status: NEWS_STATUSES.has(rawStatus as NewsStatus)
      ? (rawStatus as NewsStatus)
      : 'Draft',
    featured: parseCheckbox(cols, 'featured'),
  };
}

export function transformEvent(item: MondayItem): CalendarEvent {
  const cols = item.column_values;
  const rawCategory = getText(cols, 'category');
  const rawStatus = getText(cols, 'status');

  return {
    id: item.id,
    title: item.name,
    eventDate: parseDate(cols, 'event_date'),
    location: getText(cols, 'location') || 'TBD',
    rsvpUrl: getText(cols, 'rsvp_url') || null,
    category: EVENT_CATEGORIES.has(rawCategory as EventCategory)
      ? (rawCategory as EventCategory)
      : 'Community',
    featured: parseCheckbox(cols, 'featured'),
    status: EVENT_STATUSES.has(rawStatus as EventStatus)
      ? (rawStatus as EventStatus)
      : 'Draft',
  };
}

export function transformAlert(item: MondayItem): Alert {
  const cols = item.column_values;
  const rawPriority = getText(cols, 'priority');
  const rawStatus = getText(cols, 'status');

  return {
    id: item.id,
    headline: item.name,
    message: getText(cols, 'message'),
    priority: ALERT_PRIORITIES.has(rawPriority as AlertPriority)
      ? (rawPriority as AlertPriority)
      : 'Info',
    expiresAt: parseOptionalDate(cols, 'expires_at'),
    status: ALERT_STATUSES.has(rawStatus as AlertStatus)
      ? (rawStatus as AlertStatus)
      : 'Dismissed',
  };
}

/** Filter helpers */

export function isPublished(item: NewsItem): boolean {
  return item.status === 'Published';
}

export function isFeatured(item: NewsItem): boolean {
  return item.status === 'Published' && item.featured;
}

export function isActiveAlert(alert: Alert): boolean {
  if (alert.status !== 'Active') return false;
  if (alert.expiresAt === null) return true;
  return alert.expiresAt > new Date();
}

export function isUpcomingEvent(event: CalendarEvent): boolean {
  return event.status === 'Published' && event.eventDate > new Date();
}
