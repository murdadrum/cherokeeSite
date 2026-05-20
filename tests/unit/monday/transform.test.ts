import {
  transformNewsItem,
  transformEvent,
  transformAlert,
  isPublished,
  isFeatured,
  isActiveAlert,
  isUpcomingEvent,
} from '@/lib/monday/transform';
import type { MondayItem } from '@/lib/monday/types';

function makeItem(
  overrides: Partial<{
    id: string;
    name: string;
    columns: Record<string, { text: string; value?: string }>;
  }> = {}
): MondayItem {
  const columns = overrides.columns ?? {};
  return {
    id: overrides.id ?? 'test-id',
    name: overrides.name ?? 'Test Item',
    column_values: Object.entries(columns).map(([id, { text, value }]) => ({
      id,
      text,
      value: value ?? null,
    })),
  };
}

// ─── News ───────────────────────────────────────────────────────────────────

describe('transformNewsItem', () => {
  it('maps name to headline', () => {
    const item = makeItem({ name: 'Big News Story' });
    expect(transformNewsItem(item).headline).toBe('Big News Story');
  });

  it('maps known category correctly', () => {
    const item = makeItem({ columns: { category: { text: 'Health' } } });
    expect(transformNewsItem(item).category).toBe('Health');
  });

  it('falls back to Government for unknown category', () => {
    const item = makeItem({ columns: { category: { text: 'Unknown' } } });
    expect(transformNewsItem(item).category).toBe('Government');
  });

  it('parses publish_date into a Date', () => {
    const item = makeItem({
      columns: { publish_date: { text: '2026-05-15' } },
    });
    const result = transformNewsItem(item);
    expect(result.publishDate).toBeInstanceOf(Date);
    expect(result.publishDate.getFullYear()).toBe(2026);
  });

  it('returns new Date(0) for missing publish_date', () => {
    const item = makeItem();
    expect(transformNewsItem(item).publishDate.getTime()).toBe(0);
  });

  it('sets imageUrl to null when empty', () => {
    const item = makeItem({ columns: { image_url: { text: '' } } });
    expect(transformNewsItem(item).imageUrl).toBeNull();
  });

  it('sets imageUrl when present', () => {
    const item = makeItem({
      columns: { image_url: { text: 'https://example.com/img.jpg' } },
    });
    expect(transformNewsItem(item).imageUrl).toBe('https://example.com/img.jpg');
  });

  it('parses featured checkbox — "v" means true', () => {
    const item = makeItem({ columns: { featured: { text: 'v' } } });
    expect(transformNewsItem(item).featured).toBe(true);
  });

  it('parses featured checkbox — empty means false', () => {
    const item = makeItem({ columns: { featured: { text: '' } } });
    expect(transformNewsItem(item).featured).toBe(false);
  });

  it('maps Published status correctly', () => {
    const item = makeItem({ columns: { status: { text: 'Published' } } });
    expect(transformNewsItem(item).status).toBe('Published');
  });

  it('falls back to Draft for unknown status', () => {
    const item = makeItem({ columns: { status: { text: 'WeirdStatus' } } });
    expect(transformNewsItem(item).status).toBe('Draft');
  });
});

// ─── Events ────────────────────────────────────────────────────────────────

describe('transformEvent', () => {
  it('maps name to title', () => {
    const item = makeItem({ name: 'Cultural Gathering' });
    expect(transformEvent(item).title).toBe('Cultural Gathering');
  });

  it('maps known category', () => {
    const item = makeItem({ columns: { category: { text: 'Cultural' } } });
    expect(transformEvent(item).category).toBe('Cultural');
  });

  it('falls back to Community for unknown category', () => {
    const item = makeItem({ columns: { category: { text: 'Random' } } });
    expect(transformEvent(item).category).toBe('Community');
  });

  it('sets rsvpUrl to null when empty', () => {
    const item = makeItem({ columns: { rsvp_url: { text: '' } } });
    expect(transformEvent(item).rsvpUrl).toBeNull();
  });

  it('sets location to TBD when empty', () => {
    const item = makeItem();
    expect(transformEvent(item).location).toBe('TBD');
  });
});

// ─── Alerts ────────────────────────────────────────────────────────────────

describe('transformAlert', () => {
  it('maps known priority', () => {
    const item = makeItem({ columns: { priority: { text: 'Emergency' } } });
    expect(transformAlert(item).priority).toBe('Emergency');
  });

  it('falls back to Info for unknown priority', () => {
    const item = makeItem({ columns: { priority: { text: 'Critical' } } });
    expect(transformAlert(item).priority).toBe('Info');
  });

  it('sets expiresAt to null when empty', () => {
    const item = makeItem();
    expect(transformAlert(item).expiresAt).toBeNull();
  });

  it('parses expiresAt when present', () => {
    const item = makeItem({
      columns: { expires_at: { text: '2026-12-31' } },
    });
    expect(transformAlert(item).expiresAt).toBeInstanceOf(Date);
  });
});

// ─── Filter helpers ────────────────────────────────────────────────────────

describe('isPublished', () => {
  it('returns true for Published status', () => {
    const item = makeItem({ columns: { status: { text: 'Published' } } });
    expect(isPublished(transformNewsItem(item))).toBe(true);
  });

  it('returns false for Draft status', () => {
    const item = makeItem({ columns: { status: { text: 'Draft' } } });
    expect(isPublished(transformNewsItem(item))).toBe(false);
  });
});

describe('isFeatured', () => {
  it('returns true when published and featured', () => {
    const item = makeItem({
      columns: {
        status: { text: 'Published' },
        featured: { text: 'v' },
      },
    });
    expect(isFeatured(transformNewsItem(item))).toBe(true);
  });

  it('returns false when published but not featured', () => {
    const item = makeItem({
      columns: {
        status: { text: 'Published' },
        featured: { text: '' },
      },
    });
    expect(isFeatured(transformNewsItem(item))).toBe(false);
  });

  it('returns false when featured but not published', () => {
    const item = makeItem({
      columns: {
        status: { text: 'Draft' },
        featured: { text: 'v' },
      },
    });
    expect(isFeatured(transformNewsItem(item))).toBe(false);
  });
});

describe('isActiveAlert', () => {
  it('returns true when Active with no expiry', () => {
    const item = makeItem({ columns: { status: { text: 'Active' } } });
    expect(isActiveAlert(transformAlert(item))).toBe(true);
  });

  it('returns false when Dismissed', () => {
    const item = makeItem({ columns: { status: { text: 'Dismissed' } } });
    expect(isActiveAlert(transformAlert(item))).toBe(false);
  });

  it('returns false when Active but expired', () => {
    const item = makeItem({
      columns: {
        status: { text: 'Active' },
        expires_at: { text: '2020-01-01' },
      },
    });
    expect(isActiveAlert(transformAlert(item))).toBe(false);
  });

  it('returns true when Active with future expiry', () => {
    const item = makeItem({
      columns: {
        status: { text: 'Active' },
        expires_at: { text: '2099-12-31' },
      },
    });
    expect(isActiveAlert(transformAlert(item))).toBe(true);
  });
});
