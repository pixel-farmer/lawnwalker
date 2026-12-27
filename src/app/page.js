'use client'

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  getCarouselImage,
  getFeaturedProducts,
  getProductSize,
} from '@/app/data/products'

const featuredProducts = getFeaturedProducts()

export default function HomePage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (!isMounted) return

    const interval = setInterval(() => {
      setCurrentIndex(
        (prevIndex) => (prevIndex + 1) % featuredProducts.length
      )
    }, 4000)

    return () => clearInterval(interval)
  }, [isMounted])

  const currentPiece = featuredProducts[currentIndex]

  return (
    <main className="min-h-screen bg-white flex flex-col items-center justify-center" style={{ backgroundColor: '#ffffff' }}>
      <div className="flex flex-col items-center justify-start flex-1 w-full px-4 py-20">
        <div className="grid max-w-2xl w-full">
          {/* Reserves room for the tallest painting so the footer doesn't move between slides */}
          <div aria-hidden="true" className="[grid-area:1/1] invisible">
            <div className="aspect-[3/4] w-full" />
            <div className="h-28" />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentPiece.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="[grid-area:1/1] w-full"
            >
              <Image
                src={getCarouselImage(currentPiece)}
                alt={currentPiece.title}
                width={currentPiece.thumbnailSize?.width ?? 900}
                height={currentPiece.thumbnailSize?.height ?? 1200}
                className="w-full h-auto"
                priority={currentIndex === 0}
                sizes="(max-width: 768px) 100vw, 800px"
              />
              <div className="mt-8 text-center space-y-2">
                <h2 className="text-xl md:text-2xl font-light text-gray-900 tracking-wide font-headline">
                  {currentPiece.title}
                </h2>
                <p className="text-sm md:text-base text-gray-600 font-light">
                  {currentPiece.year} • {currentPiece.medium} • {getProductSize(currentPiece)}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </main>
  )
}
