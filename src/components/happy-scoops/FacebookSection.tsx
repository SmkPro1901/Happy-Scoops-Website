'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ExternalLink, Instagram } from 'lucide-react'

const highlights = [
  'New flavor announcements',
  'Seasonal specials & promotions',
  'Community events & updates',
  'Behind-the-scenes content',
]

export default function FacebookSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="facebook" className="bg-[#1877F2]/5 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
            Latest From Happy Scoops
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Stay connected for new flavors, specials, and community events
          </p>
        </motion.div>

        {/* CTA Card */}
        <motion.div
          className="max-w-2xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-lg"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {/* Facebook Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#1877F2] flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="white"
                className="w-8 h-8"
                aria-hidden="true"
              >
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </div>
          </div>

          <h3 className="text-center font-bold text-2xl md:text-3xl text-[#1F2937] mb-6">
            Follow Happy Scoops on Facebook
          </h3>

          {/* Bullet Points */}
          <ul className="space-y-3 mb-8 max-w-md mx-auto">
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-600">
                <span className="w-2 h-2 rounded-full bg-[#1877F2] shrink-0" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="flex justify-center mb-6">
            <a
              href="https://www.facebook.com/p/Happy-Scoops-61563536492463/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#1877F2] text-white rounded-full px-8 py-4 font-semibold hover:bg-[#166FE5] transition-colors duration-200 text-lg"
            >
              Follow Us on Facebook
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          <p className="text-center text-sm text-gray-400">
            Join our community of ice cream lovers!
          </p>
        </motion.div>

        {/* Instagram Link */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <a
            href="https://www.instagram.com/happyscoops.icecream/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#E4405F] transition-colors duration-200"
          >
            <Instagram className="w-5 h-5" />
            <span className="text-sm font-medium">
              Also find us on Instagram
            </span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}