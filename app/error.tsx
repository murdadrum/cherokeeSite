'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log to error tracking in production
    console.error('Global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-cn-white p-4">
        <div className="max-w-md w-full text-center">
          <h1 className="font-display text-3xl font-bold text-cn-ink mb-4">
            Something went wrong
          </h1>
          <p className="text-cn-muted mb-6">
            We&apos;re having trouble loading this page. This may be a
            temporary issue — please try again.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button onClick={reset}>Try Again</Button>
            <Button variant="ghost" asChild>
              <Link href="/">Go to Homepage</Link>
            </Button>
          </div>
        </div>
      </body>
    </html>
  );
}
