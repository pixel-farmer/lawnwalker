'use client'

import { motion } from 'framer-motion'
import ShopGrid from '@/app/components/ShopGrid'
import { groupByMedium } from '@/app/data/products'

export default function ShopCatalog({ products }) {
  const sections = groupByMedium(products)

  return (
    <main className="min-h-screen flex flex-col items-start text-gray-600 px-8 md:px-12 pt-2 pb-16 space-y-8 max-w-7xl mx-auto w-full">
      <motion.h1
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="text-xl md:text-xl font-bold text-gray-500 tracking-tight font-headline"
      >
        Shop
      </motion.h1>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
        className="w-full space-y-16"
      >
        {sections.length === 0 && <ShopGrid products={[]} />}
        {sections.map((section) => (
          <section key={section.title} className="space-y-6">
            <h2 className="text-2xl font-medium text-gray-600 font-headline tracking-tight border-b border-gray-100 pb-3">
              {section.title}
            </h2>
            <ShopGrid products={section.items} />
          </section>
        ))}
      </motion.div>
    </main>
  )
}
