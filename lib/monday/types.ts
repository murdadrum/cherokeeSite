export type NewsCategory =
  | 'Education'
  | 'Culture'
  | 'Government'
  | 'Health'
  | 'Infrastructure';

export type NewsStatus = 'Draft' | 'Review' | 'Published' | 'Archived';

export interface NewsItem {
  id: string;
  headline: string;
  category: NewsCategory;
  publishDate: Date;
  imageUrl: string | null;
  body: string;
  excerpt: string;
  status: NewsStatus;
  featured: boolean;
}

export type EventCategory = 'Cultural' | 'Government' | 'Health' | 'Community';

export type EventStatus = 'Draft' | 'Published' | 'Past';

export interface CalendarEvent {
  id: string;
  title: string;
  eventDate: Date;
  location: string;
  rsvpUrl: string | null;
  category: EventCategory;
  featured: boolean;
  status: EventStatus;
}

export type AlertPriority = 'Info' | 'Warning' | 'Emergency';

export type AlertStatus = 'Active' | 'Dismissed';

export interface Alert {
  id: string;
  headline: string;
  message: string;
  priority: AlertPriority;
  expiresAt: Date | null;
  status: AlertStatus;
}

/** Raw Monday.com API shapes */
export interface MondayColumnValue {
  id: string;
  text: string;
  value: string | null;
}

export interface MondayItem {
  id: string;
  name: string;
  column_values: MondayColumnValue[];
}

export interface MondayBoardResponse {
  boards: Array<{
    items_page: {
      cursor: string | null;
      items: MondayItem[];
    };
  }>;
}
