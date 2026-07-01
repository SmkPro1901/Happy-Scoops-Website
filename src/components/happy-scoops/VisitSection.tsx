'use client'

import { useMemo, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  MapPin,
  Phone,
  Truck,
  ExternalLink,
  Mail,
  Facebook,
  Instagram,
  Clock,
} from 'lucide-react'

const orderingMethods = [
  {
    number: 1,
    title: 'Visit In Person',
    recommended: true,
    description:
      'Many of our specialty flavors and custom creations are best experienced in-store.',
    icon: MapPin,
    bg: 'bg-[#FFF4D6]',
    border: 'border-[#FFF4D6]',
    href: 'https://maps.google.com/?q=300+White+Horse+Rd+Voorhees+Township+NJ+08043',
    linkText: 'Get Directions',
  },
  {
    number: 2,
    title: 'Call To Order',
    recommended: false,
    description: '609-472-6590',
    icon: Phone,
    bg: 'bg-[#DDF5FF]',
    border: 'border-[#DDF5FF]',
    href: 'tel:609-472-6590',
    linkText: 'Call Now',
  },
  {
    number: 3,
    title: 'DoorDash',
    recommended: false,
    description: 'Order for delivery',
    icon: Truck,
    bg: 'bg-white',
    border: 'border-gray-100',
    href: 'https://www.doordash.com/en/store/happy-scoops-voorhees-32369695/49521347/',
    linkText: 'Order on DoorDash',
    external: true,
  },
  {
    number: 4,
    title: 'Uber Eats',
    recommended: false,
    description: 'Order for delivery',
    icon: Truck,
    bg: 'bg-white',
    border: 'border-gray-100',
    href: 'https://www.ubereats.com/store/happy-scoops-300-white-horse-rd/hdKPOoG-WXyGSywVU2cOug',
    linkText: 'Order on Uber Eats',
    external: true,
  },
]

const hours = [
  { day: 'Wednesday', time: '4:30 PM – 8:30 PM' },
  { day: 'Thursday', time: '4:30 PM – 8:30 PM' },
  { day: 'Friday', time: '4:30 PM – 9:30 PM' },
  { day: 'Saturday', time: 'Closed' },
  { day: 'Sunday', time: '3:30 PM – 9:30 PM' },
  { day: 'Monday', time: '4:30 PM – 8:30 PM' },
  { day: 'Tuesday', time: '4:30 PM – 8:30 PM' },
]

function getTodayName(): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[new Date().getDay()]
}

export default function VisitSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })
  const todayName = useMemo(() => getTodayName(), [])

  return (
    <section id="visit" className="bg-[#F9FAFB] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={sectionRef}>
        {/* Part 1: Ordering Section */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
              Order Your Treats
            </h2>
            <p className="mt-3 text-gray-500 text-lg">
              Multiple ways to get your Happy Scoops fix
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {orderingMethods.map((method, i) => {
              const Icon = method.icon
              return (
                <motion.div
                  key={method.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  className={`bg-white rounded-2xl p-6 shadow-sm border ${method.border} hover:shadow-md transition-shadow duration-300 relative`}
                >
                  {method.recommended && (
                    <span className="absolute -top-2.5 right-4 bg-[#8ED8F8] text-[#1F2937] text-xs font-bold px-3 py-0.5 rounded-full">
                      RECOMMENDED
                    </span>
                  )}

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-full bg-[#8ED8F8] text-white font-bold flex items-center justify-center shrink-0 text-sm`}
                    >
                      {method.number}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-5 h-5 text-[#8ED8F8] shrink-0" />
                        <h3 className="font-semibold text-[#1F2937]">
                          {method.title}
                        </h3>
                      </div>
                      <p className="text-gray-600 text-sm mb-3">
                        {method.description}
                      </p>
                      <a
                        href={method.href}
                        target={method.external ? '_blank' : undefined}
                        rel={method.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-sm font-medium text-[#8ED8F8] hover:text-[#6CC4E8] transition-colors"
                      >
                        {method.linkText}
                        {method.external && (
                          <ExternalLink className="w-3.5 h-3.5" />
                        )}
                      </a>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <p className="text-center mt-6 text-sm text-gray-500 italic max-w-2xl mx-auto">
            Many of our specialty flavors and custom creations are not fully
            represented on third-party ordering platforms. Visit us in store for
            the full experience!
          </p>
        </motion.div>

        {/* Part 2: Find Us */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1F2937]">
              Find Us
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {/* Address */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5 text-[#8ED8F8]" />
                <h3 className="font-semibold text-[#1F2937]">Address</h3>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                300 White Horse Rd,<br />
                Voorhees Township, NJ 08043
              </p>
              <a
                href="https://maps.google.com/?q=300+White+Horse+Rd+Voorhees+Township+NJ+08043"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-[#8ED8F8] hover:text-[#6CC4E8] transition-colors"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-[#8ED8F8]" />
                <h3 className="font-semibold text-[#1F2937]">Hours</h3>
              </div>
              <div className="space-y-1.5">
                {hours.map((entry) => {
                  const isToday = entry.day === todayName
                  return (
                    <div
                      key={entry.day}
                      className={`flex justify-between text-sm py-1 px-2 rounded-lg ${
                        isToday
                          ? 'bg-[#DDF5FF] font-semibold text-[#1F2937]'
                          : 'text-gray-600'
                      }`}
                    >
                      <span>{entry.day}</span>
                      <span className={isToday ? 'text-[#1F2937]' : ''}>
                        {entry.time}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <Phone className="w-5 h-5 text-[#8ED8F8]" />
                <h3 className="font-semibold text-[#1F2937]">Contact</h3>
              </div>
              <div className="space-y-4">
                <a
                  href="tel:609-472-6590"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#8ED8F8] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  609-472-6590
                </a>
                <a
                  href="mailto:happyscoopsllc@gmail.com"
                  className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#8ED8F8] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  happyscoopsllc@gmail.com
                </a>
                <div className="flex gap-3 pt-2">
                  <a
                    href="https://www.facebook.com/p/Happy-Scoops-61563536492463/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-all duration-200"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.instagram.com/happyscoops.icecream/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-white/10 border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F] transition-all duration-200"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Map Embed */}
          <div className="rounded-2xl overflow-hidden shadow-md mb-10">
            <iframe
              src="https://maps.google.com/maps?q=300+White+Horse+Rd+Voorhees+Township+NJ+08043&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="400"
              style={{ border: 0, borderRadius: '1rem' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Happy Scoops Location"
            />
          </div>

          {/* Large CTA */}
          <div className="text-center">
            <a
              href="https://maps.google.com/?q=300+White+Horse+Rd+Voorhees+Township+NJ+08043"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#8ED8F8] text-[#1F2937] font-bold text-lg px-12 py-4 rounded-full hover:bg-[#7DCEE8] transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Visit Happy Scoops Today
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}