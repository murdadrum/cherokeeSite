'use client';

import Link from 'next/link';
import { CherokeeText } from '@/components/CherokeeText';

const QUICK_LINKS = [
  {
    label:    'Citizen Registration',
    labelChr: 'ᏧᏓᎴᏅ',
    href:     '/services/registration',
    icon:     '🪪',
    description: 'Register or update your Cherokee Nation citizenship',
  },
  {
    label:    'Health Services',
    labelChr: 'ᎠᏂᏔᎵᏍᎩ',
    href:     '/services/health',
    icon:     '🏥',
    description: 'Access W.W. Hastings and other health facilities',
  },
  {
    label:    'Gadugi Portal',
    labelChr: 'ᎦᏚᎩ',
    href:     'https://gadugi.cherokee.org',
    icon:     '🌐',
    description: 'Citizen self-service portal for benefits and records',
  },
  {
    label:    'Employment',
    labelChr: 'ᎠᏓᏅᏙᏗ',
    href:     '/employment',
    icon:     '💼',
    description: 'View job openings with the Cherokee Nation',
  },
];

export function QuickLinks() {
  return (
    <section aria-label="Quick links to top services" className="bg-cn-gold-light border-b border-cn-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h2 className="sr-only">Find Your Way — Top Services</h2>
        <ul
          className="grid grid-cols-2 lg:grid-cols-4 gap-3"
          role="list"
        >
          {QUICK_LINKS.map((item) => {
            const isExternal = item.href.startsWith('http');
            const Component = isExternal ? 'a' : Link;
            const extraProps = isExternal
              ? { target: '_blank', rel: 'noopener noreferrer' }
              : {};

            return (
              <li key={item.href}>
                <Component
                  href={item.href}
                  {...(extraProps as object)}
                  className="flex flex-col items-start gap-1 p-4 rounded-lg bg-white border border-cn-gold/20 hover:border-cn-gold hover:shadow-sm transition-all group"
                >
                  <span className="text-2xl" aria-hidden="true">{item.icon}</span>
                  <span className="font-semibold text-cn-ink text-sm group-hover:text-cn-forest">
                    {item.label}
                  </span>
                  <span className="text-xs text-cn-muted">{item.description}</span>
                </Component>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
