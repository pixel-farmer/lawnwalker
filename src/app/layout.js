import './globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import PageTransition from '@/app/components/PageTransition'
import SiteFooter from '@/app/components/SiteFooter'
import SiteNav from '@/app/components/SiteNav'
import { CartProvider } from '@/app/context/CartContext'

const inter = Inter({ subsets: ['latin'], weight: ['200', '300', '400', '500'] })

export const metadata = {
  metadataBase: new URL('https://www.lawnwalker.com'),
  title: 'Lawn Walker | Original Paintings',
  description:
    'Still, watchful figures with a great deal going on beneath the surface. Original paintings by Lawn Walker.',
  openGraph: {
    type: 'website',
    siteName: 'Lawn Walker',
    images: [
      {
        url: '/share-preview.jpg',
        width: 1200,
        height: 630,
        alt: 'Three portrait paintings by Lawn Walker',
      },
    ],
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ backgroundColor: '#ffffff' }} className="bg-white">
      <body
        className={`${inter.className} antialiased bg-white text-gray-900`}
        style={{ backgroundColor: '#ffffff', minHeight: '100vh' }}
      >
        <CartProvider>
        <SiteNav />

        {/* Main Content */}
        <div className="pt-16 md:pt-20 bg-white min-h-screen" style={{ backgroundColor: '#ffffff' }}>
          <PageTransition>{children}</PageTransition>
        </div>

        <SiteFooter />

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FHN93PVPKX"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FHN93PVPKX');
          `}
        </Script>
        </CartProvider>
      </body>
    </html>
  )
}
