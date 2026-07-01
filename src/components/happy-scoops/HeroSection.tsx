'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Facebook, Phone, ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Parallax Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: backgroundY }}
      >
        <Image
          src="/images/icecream 5.webp"
          alt="Happy Scoops Ice Cream"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={90}
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55 z-[1]" />

      {/* Floating Animated Dots */}
      <div className="absolute inset-0 z-[2] overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-[10%] w-32 h-32 rounded-full bg-[#8ED8F8] opacity-10 animate-pulse" />
        <div
          className="absolute top-[60%] right-[15%] w-48 h-48 rounded-full bg-[#F59E0B] opacity-[0.07] animate-pulse"
          style={{ animationDelay: '1s' }}
        />
        <div
          className="absolute bottom-[20%] left-[30%] w-24 h-24 rounded-full bg-white opacity-[0.08] animate-pulse"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute top-[15%] right-[35%] w-16 h-16 rounded-full bg-[#8ED8F8] opacity-[0.06] animate-pulse"
          style={{ animationDelay: '0.5s' }}
        />
        <div
          className="absolute bottom-[40%] left-[60%] w-20 h-20 rounded-full bg-[#F59E0B] opacity-[0.05] animate-pulse"
          style={{ animationDelay: '1.5s' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight"
        >
          Voorhees&apos; Favorite{' '}
          <span className="text-[#8ED8F8]">Family-Owned</span>
          <br className="hidden sm:block" /> Ice Cream Shop
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="mt-6 text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed"
        >
          Handcrafted sundaes, creamy milkshakes, delicious waffles, brownies, cookies, and
          customizable ice cream creations served with a smile.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollToSection('menu')}
            className="w-full sm:w-auto bg-white text-[#1F2937] font-semibold px-8 py-3.5 rounded-full hover:bg-[#8ED8F8] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer text-base"
          >
            View Menu
          </button>
          <a
            href="tel:609-472-6590"
            className="w-full sm:w-auto border-2 border-white text-white px-8 py-3.5 rounded-full hover:bg-white/10 transition-all duration-300 text-center text-base font-medium"
          >
            <span className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" />
              Call Now
            </span>
          </a>
          <a
            href="https://www.facebook.com/p/Happy-Scoops-61563536492463/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium transition-colors group"
          >
            <Facebook className="w-4 h-4" />
            Follow on Facebook
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-white/80 text-sm"
        >
          <div className="flex items-center gap-1.5">
            <span className="text-[#F59E0B]">⭐</span>
            <span className="font-medium text-white">4.7 Rating</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/40" />
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-white">90+ Reviews</span>
          </div>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-white/40" />
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-white">Family-Owned</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-[3]" />
    </section>
  )
}