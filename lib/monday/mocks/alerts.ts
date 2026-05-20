import type { Alert } from '../types';

export const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    headline: 'Scheduled Maintenance: Gadugi Portal',
    message:
      'The Gadugi citizen portal will be unavailable for scheduled maintenance on Saturday, May 24 from 10 PM to 2 AM CDT. Please complete any time-sensitive transactions before this window.',
    priority: 'Info',
    expiresAt: new Date('2026-05-25T02:00:00'),
    status: 'Active',
  },
  {
    id: 'alert-002',
    headline: 'W.W. Hastings ER — Extended Wait Times',
    message:
      'The W.W. Hastings Hospital Emergency Room is currently experiencing longer than usual wait times due to high patient volume. For non-emergency needs, please consider Cherokee Nation Community Health Centers.',
    priority: 'Warning',
    expiresAt: null,
    status: 'Active',
  },
  {
    id: 'alert-003',
    headline: 'Severe Weather Warning — Tahlequah Area',
    message:
      'The National Weather Service has issued a Tornado Watch for Cherokee County through 9 PM CDT tonight. Cherokee Nation offices in Tahlequah are dismissing staff early. Seek shelter immediately if a warning is issued in your area.',
    priority: 'Emergency',
    expiresAt: new Date('2026-05-20T21:00:00'),
    status: 'Dismissed',
  },
];
