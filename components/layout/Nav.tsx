'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import FocusTrap from 'focus-trap-react';
import { CherokeeText } from '@/components/CherokeeText';
import { LanguageToggleButton, useLanguage } from '@/components/LanguageToggle';
import { clsx } from 'clsx';

interface NavItem {
  label: string;
  labelChr: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'All Services',    labelChr: 'ᎠᏂᏍᎪᎸᏓ',  href: '/services' },
  { label: 'Our Government',  labelChr: 'ᎠᏂᏣᎳᎩ',   href: '/government' },
  { label: 'Employment',      labelChr: 'ᎠᏓᏅᏙᏗ',   href: '/employment' },
  { label: 'About The Nation',labelChr: 'ᎠᏂᎩᏚᏩᎩ',  href: '/about' },
  { label: 'Visit Us',        labelChr: 'ᎾᏍᎩᎾᎢ',   href: '/visit' },
];

export function Nav() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language } = useLanguage();

  function closeMenu() {
    setMobileOpen(false);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') closeMenu();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className="bg-cn-forest text-cn-white sticky top-0 z-40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col leading-tight hover:opacity-90 transition-opacity"
            aria-label="Cherokee Nation — home"
          >
            <span className="font-display text-lg font-bold text-cn-white">
              CHEROKEE NATION
            </span>
            <CherokeeText className="text-cn-gold text-sm" srLabel="Cherokee Nation in syllabary">
              ᎠᏂᎩᏚᏩᎩ
            </CherokeeText>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary navigation" className="hidden md:block">
            <ul className="flex items-center gap-1" role="list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="px-3 py-2 rounded text-sm font-semibold text-cn-white hover:bg-cn-forest-mid transition-colors"
                  >
                    {language === 'chr' ? (
                      <CherokeeText srLabel={item.label}>{item.labelChr}</CherokeeText>
                    ) : (
                      item.label
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <LanguageToggleButton className="hidden md:inline-flex text-cn-gold hover:text-cn-gold-light transition-colors" />

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-2 rounded text-cn-white hover:bg-cn-forest-mid transition-colors"
            >
              <span aria-hidden="true" className="block w-5 h-0.5 bg-current mb-1" />
              <span aria-hidden="true" className="block w-5 h-0.5 bg-current mb-1" />
              <span aria-hidden="true" className="block w-5 h-0.5 bg-current" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <FocusTrap
          focusTrapOptions={{
            onDeactivate: closeMenu,
            clickOutsideDeactivates: true,
          }}
        >
          <div
            id="mobile-nav"
            className="md:hidden bg-cn-forest border-t border-cn-forest-mid"
          >
            <nav aria-label="Mobile navigation">
              <ul className="px-4 py-3 space-y-1" role="list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="flex items-center px-3 py-2.5 rounded text-cn-white font-semibold hover:bg-cn-forest-mid transition-colors"
                    >
                      {language === 'chr' ? (
                        <CherokeeText srLabel={item.label}>{item.labelChr}</CherokeeText>
                      ) : (
                        item.label
                      )}
                    </Link>
                  </li>
                ))}
                <li className="pt-2 border-t border-cn-forest-mid">
                  <LanguageToggleButton className="w-full text-left px-3 py-2.5 text-cn-gold hover:bg-cn-forest-mid rounded transition-colors" />
                </li>
              </ul>
            </nav>
          </div>
        </FocusTrap>
      )}
    </header>
  );
}
