'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <main className="min-h-screen max-w-4xl mx-auto px-6 md:px-12 py-12 md:py-20 bg-white" style={{ backgroundColor: '#ffffff' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col md:flex-row gap-12 md:gap-16"
      >

        {/* Content */}
        <div className="flex-1 space-y-8">
          <div>
            <h1 className="text-xl md:text-xl font-bold text-gray-500 mb-6 tracking-tight font-headline">
              Biography
            </h1>
            <div className="space-y-4 text-gray-500 font-light leading-relaxed text-base md:text-lg">
              <p>
                I learned early to keep a still face. The people I paint know how to do that too.
              </p>
              <p>
                They look calm. They aren&rsquo;t. What they feel comes out in other ways: in what they hold, in messages scratched into the paint, in things painted out or reworked.
              </p>
              <p>
                I&rsquo;m drawn to what people survive and what they turn it into. My figures aren&rsquo;t asking for rescue. They&rsquo;ve been through the fire, and they&rsquo;re looking right at you.
              </p>
              <p>
                I call my work Folk Expressionism: still, watchful figures with a great deal going on beneath the surface.
              </p>
              <p className="pt-2 text-sm md:text-base">
                Lawn Walker received an Emerging Artist Fellowship from the{' '}
                <a
                  href="https://arts.delaware.gov/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-gray-900 transition-colors"
                >
                  Delaware Division of the Arts
                </a>{' '}
                in 2006 and an Honorable Mention in 2011.
              </p>
            </div>
          </div>

          <div>
          <h1 className="text-xl md:text-xl font-bold text-gray-500 mb-6 tracking-tight font-headline">
              Exhibitions
            </h1>
            <div className="space-y-4 text-gray-500 font-light leading-relaxed text-base md:text-lg">
          <p>February 2013 – Linus Gallery, Pasadena, CA (Gallery Group Show)</p>
          <p>November 2012 – Linus Gallery, Pasadena, CA (Online Group Show)</p>
          <p>August 2012 – Delaware Division of Arts, Mezzanine Gallery, Wilmington, DE (Solo show)</p>
          <p>February 2011 – The Dirty Show 12, Detroit, MI (Group show)</p>
          <p>September 2010 – Studio 807, Wilmington, DE (Solo show)</p>
          <p>July 2 – October 24, 2010 – Biggs Museum, Dover, DE (Award Winners X and Reunion show of the Delaware Division of the Arts (DDOA) fellowship winners)</p>
          <p>May 2010 – Red Mohawk, Wilmington, DE (Group show)</p>
          <p>December 2009 – 205 Lavinia Street, Milton, DE (Group show)</p>
          <p>October 2009 – Amandeline Gallery, Rehoboth, DE (Group show)</p>
          <p>April 2009 – AB&amp;C Advertising Agency, Wilmington, DE (Group show)</p>
          <p>March 2007 – Fish On!, Lewes, DE (Solo show)</p>
          <p>March 2007 – Amandeline Gallery, Rehoboth, DE (Group show)</p>
          <p>November 2006 – Delaware Division of Arts, Mezzanine Gallery, Wilmington, DE (Solo show)</p>
          <p>June 2006 – Biggs Museum, Dover, DE (group show of the Delaware Division of the Arts (DDOA) fellowship winners)</p>
          <p>March 2006 – DCOR, Rehoboth Beach, DE (Solo show)</p>
          <p>December 2005 – February 2006 – AIPH,  Philadelphia, PA (Group show)</p>
          <p>October 2005 - 205 Lavinia Street, Milton, DE (Solo show)</p>
          <p>March 2005 - 205 Lavinia Street, Milton, DE (Solo show)</p>
          </div>
          </div>

          {/* Contact Section */}
          
        </div>
      </motion.div>
    </main>
  )
}
