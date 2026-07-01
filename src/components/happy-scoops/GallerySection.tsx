'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { useRef } from 'react'

const categories = ['All', 'Ice Cream', 'Milkshakes', 'Store'] as const
type Category = (typeof categories)[number]

interface GalleryImage {
  src: string
  category: 'Ice Cream' | 'Milkshakes' | 'Store'
  alt: string
}

const galleryImages: GalleryImage[] = [
  { src: '/images/icecream 3.webp', category: 'Ice Cream', alt: 'Premium ice cream scoops' },
  { src: '/images/icecream 4.webp', category: 'Ice Cream', alt: 'Colorful ice cream flavors' },
  { src: '/images/icecream 5.webp', category: 'Ice Cream', alt: 'Delicious ice cream treat' },
  { src: '/images/icecream 6.webp', category: 'Ice Cream', alt: 'Ice cream cone selection' },
  { src: '/images/icecream 7.webp', category: 'Ice Cream', alt: 'Artisan ice cream creation' },
  { src: '/images/milkshakes 2.webp', category: 'Milkshakes', alt: 'Thick creamy milkshake' },
  { src: '/images/milkshakes 4.webp', category: 'Milkshakes', alt: 'Specialty milkshake' },
  { src: '/images/Happy Scoops Restaurant Enterance.webp', category: 'Store', alt: 'Happy Scoops store front' },
]

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<Category>('All')
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  const filteredImages = activeFilter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeFilter)

  const closeModal = () => setSelectedImage(null)

  return (
    <section id="gallery" className="bg-[#F9FAFB] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
            The Happy Scoops Experience
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            A glimpse into our world of sweet creations
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          className="flex justify-center gap-2 flex-wrap mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-[#8ED8F8] text-[#1F2937]'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-[#8ED8F8]'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[220px] lg:auto-rows-[240px]">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => {
              const isFirst = index === 0
              return (
                <motion.div
                  key={image.src}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`rounded-2xl overflow-hidden cursor-pointer relative group ${
                    isFirst ? 'col-span-2 row-span-2' : ''
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={isFirst
                      ? '(max-width: 768px) 100vw, (max-width: 1024px) 66vw, 50vw'
                      : '(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw'
                    }
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 group-hover:shadow-lg" />
                  <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 ring-[#8ED8F8]/50 transition-all duration-300" />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeModal}
          >
            <motion.div
              className="relative max-w-5xl max-h-[85vh] w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].alt}
                width={1200}
                height={800}
                className="w-full h-auto max-h-[85vh] object-contain rounded-2xl"
              />
              <button
                onClick={closeModal}
                className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors shadow-lg"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}