'use client'

import './globals.css'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import SiteNav from '@/app/components/SiteNav'
import { CartProvider } from '@/app/context/CartContext'

const inter = Inter({ subsets: ['latin'], weight: ['200', '300', '400', '500'] })

export default function RootLayout({ children }) {
  const pathname = usePathname()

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
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white"
            style={{ backgroundColor: '#ffffff' }}
          >
            {children}
          </motion.div>
        </div>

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
