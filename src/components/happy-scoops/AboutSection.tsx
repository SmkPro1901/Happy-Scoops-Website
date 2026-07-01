'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const stats = [
  { label: '4.7 ⭐ Rating', display: '4.7' },
  { label: '90+ Happy Reviews', display: '90+' },
  { label: 'Family Owned', display: '👨‍👩‍👧‍👦' },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
            A Scoop of Happiness for Every Guest
          </h2>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-lg"
          >
            <Image
              src="/images/Happy Scoops Restaurant Enterance.webp"
              alt="Happy Scoops store entrance"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              loading="lazy"
            />
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <p className="text-[#8ED8F8] font-semibold text-lg mb-4">
              Bringing Happiness, One Scoop at a Time
            </p>

            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Happy Scoops is more than just an ice cream shop — we&apos;re a
                family-owned destination where memories are made one scoop at a
                time. Located in the heart of Voorhees Township, we&apos;ve built
                our reputation on handcrafted treats, warm hospitality, and a
                genuine love for bringing smiles to our community.
              </p>
              <p>
                Every visit to Happy Scoops is designed to be an experience. From
                our hand-dipped ice cream with dozens of flavors to our
                build-your-own sundaes, creamy milkshakes, sweet stacks, and
                rootbeer floats — there&apos;s something for everyone in the
                family.
              </p>
              <p>
                We believe that the best ice cream is served with a smile, and
                our friendly team is here to make sure every guest feels welcome.
                Whether you&apos;re a regular or visiting for the first time, we
                can&apos;t wait to serve you.
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-8 border-t border-gray-100">
              {stats.map((stat, i) => (
                <div key={stat.label} className="flex items-center gap-3">
                  {i > 0 && <div className="w-px h-8 bg-gray-200" />}
                  <span className="text-xl font-bold text-[#1F2937]">
                    {stat.display}
                  </span>
                  <span className="text-sm text-gray-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}