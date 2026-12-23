'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import CartButton from '@/app/components/CartButton'

const TINY_ART_URL =
  'https://www.etsy.com/shop/LawnWalker?ref=seller-platform-mcnav&section_id=55473457'

const links = [
  { href: '/', label: 'Home', isActive: (path) => path === '/' },
  {
    href: '/projects/paintings/viewproject',
    label: 'Gallery',
    isActive: (path) => path.startsWith('/projects/paintings'),
  },
  { href: '/about', label: 'Biography', isActive: (path) => path === '/about' },
  {
    href: '/shop',
    label: 'Shop',
    isActive: (path) => path === '/shop' || path.startsWith('/shop/'),
  },
]

const linkBase = 'font-light tracking-wide transition-colors font-headline'
const linkColor = (active) =>
  active ? 'text-gray-900' : 'text-gray-600 hover:text-gray-900'

export default function SiteNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 border-b border-gray-100 ${
        open ? 'bg-white' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 md:py-6">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={close}
            className="text-lg md:text-xl font-light tracking-wide text-gray-900 hover:text-gray-600 transition-colors font-headline whitespace-nowrap"
          >
            Lawn Walker
          </Link>

          {/* Tablet and desktop */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12">
            {links.map(({ href, label, isActive }) => (
              <Link
                key={href}
                href={href}
                className={`text-base ${linkBase} ${linkColor(isActive(pathname))}`}
              >
                {label}
              </Link>
            ))}
            <CartButton />
            <a
              href={TINY_ART_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-base whitespace-nowrap ${linkBase} ${linkColor(false)}`}
            >
              Tiny Art
            </a>
          </div>

          {/* Phone: cart stays visible, everything else is in the menu */}
          <div className="flex md:hidden items-center gap-6">
            <CartButton />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="-my-2 -mr-2.5 flex w-11 h-11 items-center justify-center text-gray-700"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-gray-100 px-6 py-2 max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          {links.map(({ href, label, isActive }) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              className={`block py-3 text-base ${linkBase} ${linkColor(isActive(pathname))}`}
            >
              {label}
            </Link>
          ))}
          <a
            href={TINY_ART_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className={`block py-3 text-base ${linkBase} ${linkColor(false)}`}
          >
            Tiny Art
          </a>
        </div>
      )}
    </nav>
  )
}
