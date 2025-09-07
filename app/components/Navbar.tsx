'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/posts', label: 'Posts' },
  { href: '/categories', label: 'Categories' },
  { href: '/about', label: 'About' },
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close menu on route change
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 bg-black text-white px-3 py-2 rounded">
        Skip to content
      </a>

      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold tracking-tight">
          YourBrand
        </Link>

        <button
          type="button"
          aria-controls="primary-nav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-md p-2 hover:bg-black/5 md:hidden"
        >
          {/* simple hamburger */}
          <span className="block h-0.5 w-5 bg-black mb-1"></span>
          <span className="block h-0.5 w-5 bg-black mb-1"></span>
          <span className="block h-0.5 w-5 bg-black"></span>
        </button>

        <ul
          id="primary-nav"
          className={`absolute left-0 right-0 top-14 grid gap-1 border-b bg-white p-3 md:static md:flex md:gap-2 md:border-0 md:p-0 ${
            open ? 'grid' : 'hidden md:flex'
          }`}
        >
          {links.map(({ href, label }) => {
            const active = pathname === href || (href !== '/' && pathname?.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded px-3 py-2 hover:bg-black/5 md:px-2 ${
                    active ? 'font-medium text-black' : 'text-gray-700'
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
