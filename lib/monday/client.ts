import { GraphQLClient } from 'graphql-request';
import { GET_NEWS_ITEMS, GET_EVENTS, GET_ALERTS } from './queries';
import {
  transformNewsItem,
  transformEvent,
  transformAlert,
  isPublished,
  isFeatured,
  isActiveAlert,
  isUpcomingEvent,
} from './transform';
import type { NewsItem, CalendarEvent, Alert, MondayBoardResponse } from './types';

const USE_MOCK = process.env.MONDAY_USE_MOCK === 'true';

const client = new GraphQLClient('https://api.monday.com/v2', {
  headers: {
    Authorization: process.env.MONDAY_API_TOKEN ?? '',
    'Content-Type': 'application/json',
    'API-Version': '2024-10',
  },
});

async function queryMonday<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  return client.request<T>(query, variables);
}

// ─── News ──────────────────────────────────────────────────────────────────

export async function getNewsItems(limit = 12): Promise<NewsItem[]> {
  if (USE_MOCK) {
    const { mockNews } = await import('./mocks');
    return mockNews.filter(isPublished).slice(0, limit);
  }

  const data = await queryMonday<MondayBoardResponse>(GET_NEWS_ITEMS, {
    boardId: process.env.MONDAY_NEWS_BOARD_ID,
    limit,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  return items.map(transformNewsItem).filter(isPublished);
}

export async function getFeaturedNews(limit = 3): Promise<NewsItem[]> {
  if (USE_MOCK) {
    const { mockNews } = await import('./mocks');
    return mockNews.filter(isFeatured).slice(0, limit);
  }

  const data = await queryMonday<MondayBoardResponse>(GET_NEWS_ITEMS, {
    boardId: process.env.MONDAY_NEWS_BOARD_ID,
    limit: 50,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  return items.map(transformNewsItem).filter(isFeatured).slice(0, limit);
}

export async function getNewsById(id: string): Promise<NewsItem | null> {
  if (USE_MOCK) {
    const { mockNews } = await import('./mocks');
    return mockNews.find((item) => item.id === id) ?? null;
  }

  const data = await queryMonday<MondayBoardResponse>(GET_NEWS_ITEMS, {
    boardId: process.env.MONDAY_NEWS_BOARD_ID,
    limit: 200,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  const found = items.find((item) => item.id === id);
  return found ? transformNewsItem(found) : null;
}

// ─── Events ────────────────────────────────────────────────────────────────

export async function getUpcomingEvents(limit = 8): Promise<CalendarEvent[]> {
  if (USE_MOCK) {
    const { mockEvents } = await import('./mocks');
    return mockEvents
      .filter(isUpcomingEvent)
      .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime())
      .slice(0, limit);
  }

  const data = await queryMonday<MondayBoardResponse>(GET_EVENTS, {
    boardId: process.env.MONDAY_EVENTS_BOARD_ID,
    limit: 50,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  return items
    .map(transformEvent)
    .filter(isUpcomingEvent)
    .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime())
    .slice(0, limit);
}

export async function getAllEvents(): Promise<CalendarEvent[]> {
  if (USE_MOCK) {
    const { mockEvents } = await import('./mocks');
    return mockEvents.sort(
      (a, b) => a.eventDate.getTime() - b.eventDate.getTime()
    );
  }

  const data = await queryMonday<MondayBoardResponse>(GET_EVENTS, {
    boardId: process.env.MONDAY_EVENTS_BOARD_ID,
    limit: 100,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  return items
    .map(transformEvent)
    .sort((a, b) => a.eventDate.getTime() - b.eventDate.getTime());
}

// ─── Alerts ────────────────────────────────────────────────────────────────

export async function getActiveAlerts(): Promise<Alert[]> {
  if (USE_MOCK) {
    const { mockAlerts } = await import('./mocks');
    return mockAlerts.filter(isActiveAlert);
  }

  const data = await queryMonday<MondayBoardResponse>(GET_ALERTS, {
    boardId: process.env.MONDAY_ALERTS_BOARD_ID,
  });

  const items = data.boards[0]?.items_page.items ?? [];
  return items.map(transformAlert).filter(isActiveAlert);
}
