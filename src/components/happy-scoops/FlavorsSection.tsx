'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Snowflake,
  Sparkles,
  Palette,
  Clock,
  Heart,
  Users,
  ExternalLink,
} from 'lucide-react'

const specials = [
  {
    title: 'Seasonal Favorites',
    description:
      'From pumpkin spice in fall to peppermint in winter, our seasonal flavors celebrate every time of year.',
    icon: Snowflake,
  },
  {
    title: 'New Arrivals',
    description:
      "We're always experimenting with new flavors and creations. Ask what's new!",
    icon: Sparkles,
  },
  {
    title: 'Custom Creations',
    description:
      'Build your dream sundae with unlimited combinations of flavors, toppings, and drizzles.',
    icon: Palette,
  },
  {
    title: 'Limited Time Offers',
    description:
      "Special treats that won't last forever. Follow us on Facebook to never miss one!",
    icon: Clock,
  },
  {
    title: 'Pup Cup Special',
    description:
      "Don't forget your furry friend! Our famous Pup Cups are a hit with dogs of all sizes.",
    icon: Heart,
  },
  {
    title: 'Catering & Parties',
    description:
      'Make your next event sweeter. Contact us about ice cream catering options.',
    icon: Users,
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1 },
  }),
}

export default function FlavorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' })

  return (
    <section id="specials" className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Header */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
            Flavors &amp; Specials
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            There&apos;s always something new at Happy Scoops
          </p>
        </motion.div>

        {/* Specials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specials.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate={isInView ? 'visible' : 'hidden'}
                className="bg-[#DDF5FF] rounded-2xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-[#8ED8F8]/20 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-[#8ED8F8]" />
                </div>
                <h3 className="font-semibold text-lg text-[#1F2937]">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-gray-600 mb-4">
            Follow us on Facebook for the latest updates and flavor drops!
          </p>
          <a
            href="https://www.facebook.com/p/Happy-Scoops-61563536492463/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1877F2] text-white rounded-full px-6 py-3 font-semibold hover:bg-[#166FE5] transition-colors duration-200"
          >
            Follow on Facebook
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}