'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, MapPin } from 'lucide-react'

export default function MobileCTA() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-white/90 backdrop-blur-xl border-t border-gray-200/60 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
          style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
        >
          <div className="flex items-stretch">
            <a
              href="tel:609-472-6590"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold bg-[#8ED8F8] text-[#1F2937] transition-colors duration-200 active:bg-[#7cc8e8]"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=300+White+Horse+Rd+Voorhees+Township+NJ+08043"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-bold border-2 border-[#8ED8F8] text-[#1F2937] transition-colors duration-200 active:bg-[#8ED8F8]/10"
            >
              <MapPin className="w-4 h-4" />
              Directions
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}