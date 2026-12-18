'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { email } from '../site';

const links = [
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Skills', 'skills'],
  ['Writing', 'articles'],
];

export default function Navbar() {
  const path = usePathname();
  const current = path.startsWith('/projects/')
    ? 'projects'
    : path.startsWith('/articles')
      ? 'articles'
      : '';
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    const sections = links.map(([, id]) => document.getElementById(id)).filter((el) => el !== null);
    if (!sections.length) return;
    const sync = () => {
      const marker = innerHeight * 0.35;
      setActive(
        sections.find((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top <= marker && rect.bottom > marker;
        })?.id || '',
      );
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);
  const toggle = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);
  return (
    <>
      <a href="#main-content" className="skip">
        Skip to content
      </a>
      <nav
        ref={nav}
        className="nav"
        aria-label="Main"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
        }}
      >
        <div className="wrap">
          <Link
            href="/"
            className="brand"
            onClick={() => setOpen(false)}
            aria-label="Sameem Qureshi home"
          >
            <svg
              viewBox="0 0 44 32"
              width="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              aria-hidden="true"
            >
              <path d="M23 5H10a6 6 0 0 0 0 12h5a5 5 0 0 1 0 10H1" />
              <path stroke="var(--accent)" d="M20 18a10 10 0 1 1 6 8M31 19l11 11" />
            </svg>
          </Link>
          <button
            className="menu"
            ref={toggle}
            aria-controls="nav-links"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <div id="nav-links" className={open ? 'links open' : 'links'}>
            {links.map(([name, id]) => (
              <Link
                key={id}
                aria-current={(current || active) === id ? 'location' : undefined}
                href={'/#' + id}
                onClick={() => setOpen(false)}
              >
                {name}
              </Link>
            ))}
          </div>
          <a className="contact" href={'mailto:' + email}>
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>
    </>
  );
}
