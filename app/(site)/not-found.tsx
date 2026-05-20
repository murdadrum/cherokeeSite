import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
      <CherokeeText srLabel="Page not found in Cherokee" className="text-cn-gold text-2xl block mb-2">
        ᎤᏅᏒᎢ ᎢᏳᏍᏗ ᏝᎢᏗᏍᏗ
      </CherokeeText>
      <h1 className="font-display text-4xl font-bold text-cn-ink mb-4">
        Page Not Found
      </h1>
      <p className="text-cn-muted text-lg mb-8">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
        Use the links below to find what you need.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
        <Button asChild>
          <Link href="/">Go to Homepage</Link>
        </Button>
        <Button variant="secondary" asChild>
          <Link href="/services">All Services</Link>
        </Button>
      </div>

      <div className="bg-cn-forest-light rounded-lg p-6 text-left">
        <h2 className="font-display font-bold text-cn-ink mb-3">
          Looking for something specific?
        </h2>
        <ul className="space-y-2 text-sm">
          <li>
            <Link href="/services/registration" className="text-cn-forest hover:underline">
              → Citizenship Registration
            </Link>
          </li>
          <li>
            <Link href="/services/health" className="text-cn-forest hover:underline">
              → Health Services
            </Link>
          </li>
          <li>
            <Link href="/news" className="text-cn-forest hover:underline">
              → Latest News
            </Link>
          </li>
          <li>
            <Link href="/government" className="text-cn-forest hover:underline">
              → Our Government
            </Link>
          </li>
          <li>
            <a href="https://gadugi.cherokee.org" target="_blank" rel="noopener noreferrer" className="text-cn-forest hover:underline">
              → Gadugi Citizen Portal ↗
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
