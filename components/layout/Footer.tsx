import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';

const FOOTER_LINKS = [
  { label: 'Privacy Policy',    href: '/privacy' },
  { label: 'Accessibility',     href: '/accessibility' },
  { label: 'Contact Us',        href: '/contact' },
  { label: 'Careers',           href: '/employment' },
  { label: 'News',              href: '/news' },
];

const SOCIAL_LINKS = [
  { label: 'Facebook',  href: 'https://www.facebook.com/CherokeeNation' },
  { label: 'X/Twitter', href: 'https://twitter.com/CherokeeNation' },
  { label: 'YouTube',   href: 'https://www.youtube.com/user/CherokeeNation' },
  { label: 'Instagram', href: 'https://www.instagram.com/cherokeenation' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cn-ink text-cn-white mt-auto" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <p className="font-display text-xl font-bold mb-1">CHEROKEE NATION</p>
            <CherokeeText
              className="text-cn-gold text-base block mb-3"
              srLabel="Cherokee Nation in syllabary"
            >
              ᎠᏂᎩᏚᏩᎩ
            </CherokeeText>
            <p className="text-sm text-gray-400 max-w-xs">
              The Cherokee Nation is the largest Native American tribe in the
              United States, with more than 450,000 citizens worldwide.
            </p>
          </div>

          {/* Links */}
          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2" role="list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-gray-400 hover:text-cn-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <h2 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
              Follow Us
            </h2>
            <ul className="flex flex-wrap gap-3" role="list">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-cn-gold transition-colors"
                    aria-label={`${link.label} (opens in new tab)`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          <p>
            &copy; {year} Cherokee Nation. All rights reserved.{' '}
            <CherokeeText srLabel="Next seven generations">
              ᎢᎩᏯᏔᏁᎵᏓᏍᏗ ᎠᎯᏯᏓ ᎤᏓᏅᏘ
            </CherokeeText>
          </p>
        </div>
      </div>
    </footer>
  );
}
