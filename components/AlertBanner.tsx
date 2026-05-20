'use client';

import { useState } from 'react';
import type { Alert } from '@/lib/monday/types';

interface AlertBannerProps {
  alerts: Alert[];
}

const priorityConfig = {
  Emergency: {
    bg: 'bg-red-700',
    text: 'text-white',
    border: 'border-red-900',
    label: 'Emergency',
    icon: '⚠️',
  },
  Warning: {
    bg: 'bg-amber-500',
    text: 'text-amber-950',
    border: 'border-amber-700',
    label: 'Warning',
    icon: '⚡',
  },
  Info: {
    bg: 'bg-cn-sky-light',
    text: 'text-cn-sky',
    border: 'border-cn-sky/30',
    label: 'Notice',
    icon: 'ℹ️',
  },
} as const;

export function AlertBanner({ alerts }: AlertBannerProps) {
  const [dismissed, setDismissed] = useState<Set<string>>(new Set());

  const visible = alerts.filter((a) => !dismissed.has(a.id));

  if (visible.length === 0) return null;

  return (
    <div role="region" aria-label="Site alerts">
      {visible.map((alert) => {
        const config = priorityConfig[alert.priority];
        return (
          <div
            key={alert.id}
            role="alert"
            className={`${config.bg} ${config.text} border-b ${config.border}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-start gap-3">
              <span aria-hidden="true" className="text-base shrink-0 mt-0.5">
                {config.icon}
              </span>
              <div className="flex-1 min-w-0">
                <span className="font-semibold font-body text-sm">
                  <span className="sr-only">{config.label}: </span>
                  {alert.headline}
                  {alert.message && (
                    <span className="font-normal ml-1.5">{alert.message}</span>
                  )}
                </span>
              </div>
              <button
                onClick={() =>
                  setDismissed((prev) => new Set([...prev, alert.id]))
                }
                aria-label={`Dismiss alert: ${alert.headline}`}
                className="shrink-0 hover:opacity-70 transition-opacity ml-2"
              >
                <span aria-hidden="true" className="text-base">×</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
