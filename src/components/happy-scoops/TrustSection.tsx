'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Star,
  MessageSquare,
  Heart,
  Sparkles,
  Users,
  MapPin,
  Leaf,
  Gem,
} from 'lucide-react'

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  prefix = '',
  inView,
}: {
  target: number
  decimals?: number
  suffix?: string
  prefix?: string
  inView: boolean
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    let start = 0
    const duration = 2000
    const startTime = performance.now()

    function step(currentTime: number) {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = eased * target
      setCount(current)

      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }

    requestAnimationFrame(step)
  }, [inView, target])

  return (
    <span>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

const trustItems = [
  {
    icon: Star,
    label: '4.7-Star Rating',
    description: 'Consistently top-rated by our loyal customers',
    value: 4.7,
    isCounter: true,
    decimals: 1,
  },
  {
    icon: MessageSquare,
    label: '90+ Reviews',
    description: 'And counting — hear what our guests say',
    value: 90,
    isCounter: true,
    decimals: 0,
    suffix: '+',
  },
  {
    icon: Heart,
    label: 'Family-Owned',
    description: 'Proudly serving our community since day one',
    isCounter: false,
  },
  {
    icon: Sparkles,
    label: 'Custom Sundaes',
    description: 'Build your own perfect sundae creation',
    isCounter: false,
  },
  {
    icon: Users,
    label: 'Friendly Service',
    description: 'Warm smiles and personalized recommendations',
    isCounter: false,
  },
  {
    icon: MapPin,
    label: 'Community Favorite',
    description: 'A beloved spot in the heart of Voorhees',
    isCounter: false,
  },
  {
    icon: Leaf,
    label: 'Fresh Treats',
    description: 'Made with quality ingredients every single day',
    isCounter: false,
  },
  {
    icon: Gem,
    label: 'Hidden Gem',
    description: 'A delightful discovery you will want to share',
    isCounter: false,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
}

export default function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })

  return (
    <section
      id="trust"
      ref={sectionRef}
      className="bg-white py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-bold text-3xl md:text-4xl text-[#1F2937]">
            Why People Love Happy Scoops
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            A beloved neighborhood gem trusted by families across Voorhees
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {trustItems.map((item) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                variants={itemVariants}
                className="flex flex-col items-center text-center p-4"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DDF5FF] text-[#8ED8F8]">
                  <Icon className="h-6 w-6" />
                </div>
                {item.isCounter ? (
                  <>
                    <span className="font-bold text-2xl text-[#1F2937]">
                      <AnimatedCounter
                        target={item.value}
                        decimals={item.decimals}
                        suffix={item.suffix || ''}
                        inView={isInView}
                      />
                    </span>
                    <span className="mt-0.5 font-semibold text-sm text-[#1F2937]">
                      {item.label}
                    </span>
                  </>
                ) : (
                  <span className="font-semibold text-sm text-[#1F2937]">
                    {item.label}
                  </span>
                )}
                <p className="mt-1.5 text-xs text-gray-500 leading-relaxed max-w-[160px]">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}