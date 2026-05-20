'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function SiteError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Site error:', error);
  }, [error]);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <h1 className="font-display text-3xl font-bold text-cn-ink mb-4">
        Something went wrong
      </h1>
      <p className="text-cn-muted text-lg mb-8">
        We&apos;re having trouble loading this page. This may be a temporary
        issue with our content system. Please try again in a moment.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button onClick={reset}>Try Again</Button>
        <Button variant="ghost" asChild>
          <Link href="/">Go to Homepage</Link>
        </Button>
        <Button variant="ghost" asChild>
          <Link href="/services">Find a Service</Link>
        </Button>
      </div>
    </div>
  );
}
