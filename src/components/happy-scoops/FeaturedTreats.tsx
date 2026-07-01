'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useInView } from 'framer-motion'

const TREATS = [
  {
    name: 'Premium Ice Cream',
    description: 'Hand-dipped and soft serve in dozens of flavors',
    image: '/images/icecream 5.webp',
  },
  {
    name: 'Build Your Own Sundae',
    description: 'Choose your flavors, toppings, and drizzle',
    image: '/images/icecream 4.webp',
  },
  {
    name: 'Milkshakes',
    description: 'Creamy blends with your favorite mix-ins',
    image: '/images/milkshakes 4.webp',
  },
  {
    name: 'Soft Serve Treats',
    description: 'Classic and creative soft serve creations',
    image: '/images/icecream 3.webp',
  },
  {
    name: 'Sweet Stacks',
    description: 'Layers of ice cream and toppings stacked high',
    image: '/images/icecream 6.webp',
  },
  {
    name: 'Rootbeer Floats',
    description: 'Classic root beer with creamy vanilla soft serve',
    image: '/images/milkshakes 2.webp',
  },
]

function TreatCard({
  treat,
  index,
}: {
  treat: (typeof TREATS)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group rounded-2xl overflow-hidden bg-white shadow-md border border-gray-100 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={treat.image}
          alt={treat.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-lg text-[#1F2937] mb-1.5">
          {treat.name}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed">
          {treat.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function FeaturedTreats() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-60px' })

  return (
    <section id="featured" className="bg-[#F9FAFB] py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={
            titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
          }
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937] tracking-tight">
            Our Treats
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Something Sweet for Everyone
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {TREATS.map((treat, index) => (
            <TreatCard key={treat.name} treat={treat} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}