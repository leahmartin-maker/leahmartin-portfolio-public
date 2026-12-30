import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
import { SOCIAL_LINKS } from '../../data/home-content';

const ICONS = { TikTok: FaTiktok, Instagram: FaInstagram, Facebook: FaFacebookF };

export default function SiteFooter() {
  return (
    <footer className="border-t border-line px-5 py-16 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-4">
          <p className="text-balance text-2xl font-light tracking-tight text-ink md:text-3xl">
            {"Let's create something together."}
          </p>
          <Link
            href="/contact"
            className="inline-flex w-fit items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm text-charcoal transition-opacity hover:opacity-90"
          >
            Get in touch <span aria-hidden="true">{'→'}</span>
          </Link>
        </div>

        <ul className="flex items-center gap-2" aria-label="Social media">
          {SOCIAL_LINKS.map(({ label, href }) => {
            const Icon = ICONS[label];
            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-muted hover:text-ink"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mx-auto mt-14 max-w-6xl font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
        Leah Grundhauser • Fine Artist • Muralist • Creator
      </p>
    </footer>
  );
}
