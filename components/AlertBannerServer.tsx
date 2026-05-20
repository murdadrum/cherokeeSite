import { getActiveAlerts } from '@/lib/monday/client';
import { AlertBanner } from './AlertBanner';

// Force alerts to never be cached — emergency/warning alerts need near-real-time delivery
export const dynamic = 'force-dynamic';

export async function AlertBannerServer() {
  const alerts = await getActiveAlerts();
  return <AlertBanner alerts={alerts} />;
}
