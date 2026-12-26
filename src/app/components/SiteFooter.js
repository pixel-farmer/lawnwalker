const SUBSTACK_URL = 'https://lawnwalker.substack.com'

/** Add new accounts here and they appear in the footer on every page. */
const socialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/lawnwalker/' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@lawnwalkerart' },
  { label: 'YouTube', href: 'https://www.youtube.com/@lawnwalker' },
  { label: 'X', href: 'https://x.com/lawn_walker' },
  { label: 'Substack', href: SUBSTACK_URL },
]

export default function SiteFooter() {
  return (
    <footer className="border-t border-gray-100 bg-white">
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-gray-600 font-headline">
            Stories about the paintings and the messy human things behind them.
          </h2>
          <a
            href={`${SUBSTACK_URL}/subscribe`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2.5 rounded bg-gray-900 hover:bg-gray-800 text-white text-sm font-light tracking-wide transition-colors"
          >
            Subscribe on Substack
          </a>
        </div>

        <div className="space-y-3 md:text-right">
          <ul className="flex flex-wrap md:justify-end gap-x-6 gap-y-1">
            {socialLinks.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1.5 text-sm font-light text-gray-600 hover:text-gray-900 transition-colors"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-xs font-light text-gray-500">
            © {new Date().getFullYear()} Lawn Walker
          </p>
        </div>
      </div>
    </footer>
  )
}
