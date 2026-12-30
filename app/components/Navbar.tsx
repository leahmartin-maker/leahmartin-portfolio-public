'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/#collections', label: 'Shop' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-line bg-charcoal/90 backdrop-blur">
      <nav aria-label="Main navigation" className="flex h-full items-center justify-between px-5 md:px-8">
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-drawer"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md text-ink transition-colors hover:bg-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-muted"
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span
            aria-hidden="true"
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            aria-hidden="true"
            className={`h-px w-5 bg-ink transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>

        <Link href="/" className="font-mono text-xs uppercase tracking-[0.3em] text-muted transition-colors hover:text-ink">
          Leah Grundhauser
        </Link>

        <span className="w-10" aria-hidden="true" />
      </nav>

      {open && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 top-16 z-40 bg-charcoal/70"
        />
      )}

      <div
        id="site-drawer"
        className={`fixed left-0 top-16 z-50 h-[calc(100svh-4rem)] w-72 border-r border-line bg-surface transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'pointer-events-none -translate-x-full'
        }`}
        aria-hidden={!open}
        inert={!open}
      >
        <ul className="flex flex-col gap-1 p-6">
          {NAV_LINKS.map((link, i) => (
            <li key={link.label}>
              <Link
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-2xl font-light tracking-tight text-ink transition-colors hover:bg-charcoal"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="absolute bottom-6 left-9 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
          Fine Artist • Muralist • Creator
        </p>
      </div>
    </header>
  );
}
