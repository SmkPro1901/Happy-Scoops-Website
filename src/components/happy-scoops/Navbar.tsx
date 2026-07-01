'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Menu, Instagram, Facebook, X } from 'lucide-react'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'

const NAV_LINKS = [
  { label: 'Home', href: 'home' },
  { label: 'Menu', href: 'menu' },
  { label: 'Gallery', href: 'gallery' },
  { label: 'Flavors & Specials', href: 'specials' },
  { label: 'About Us', href: 'about' },
  { label: 'Visit Us', href: 'visit' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex-shrink-0 cursor-pointer"
          >
            <Image
              src="/images/LOGO.webp"
              alt="Happy Scoops"
              width={48}
              height={48}
              className="h-12 w-auto rounded-md"
              priority
            />
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className={`px-3 xl:px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 cursor-pointer ${
                  activeSection === link.href
                    ? 'text-[#8ED8F8] bg-[#8ED8F8]/10'
                    : scrolled
                      ? 'text-[#1F2937] hover:text-[#8ED8F8] hover:bg-[#8ED8F8]/5'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:609-472-6590"
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 ${
                scrolled
                  ? 'text-[#1F2937] hover:bg-[#8ED8F8]/10'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
            <button
              onClick={() => scrollToSection('menu')}
              className="bg-[#8ED8F8] text-[#1F2937] px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#7cc8e8] transition-all duration-200 shadow-md hover:shadow-lg cursor-pointer"
            >
              Order Now
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-3 lg:hidden">
            <a
              href="tel:609-472-6590"
              className={`p-2 rounded-full transition-colors ${
                scrolled ? 'text-[#1F2937]' : 'text-white'
              }`}
            >
              <Phone className="w-5 h-5" />
            </a>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    scrolled
                      ? 'text-[#1F2937] hover:bg-gray-100'
                      : 'text-white hover:bg-white/10'
                  }`}
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white p-0 overflow-y-auto">
                <SheetHeader className="px-6 pt-6 pb-4 border-b border-gray-100">
                  <SheetTitle className="flex items-center gap-3">
                    <Image
                      src="/images/LOGO.webp"
                      alt="Happy Scoops"
                      width={40}
                      height={40}
                      className="h-10 w-auto rounded-md"
                    />
                    <span className="text-[#1F2937]">Happy Scoops</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col px-4 py-4 gap-1">
                  {NAV_LINKS.map((link) => (
                    <SheetClose asChild key={link.href}>
                      <button
                        onClick={() => {
                          scrollToSection(link.href)
                          setMobileOpen(false)
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                          activeSection === link.href
                            ? 'text-[#8ED8F8] bg-[#8ED8F8]/10'
                            : 'text-[#1F2937] hover:bg-gray-50'
                        }`}
                      >
                        {link.label}
                        {activeSection === link.href && (
                          <motion.div
                            layoutId="mobile-active"
                            className="w-1.5 h-1.5 rounded-full bg-[#8ED8F8]"
                          />
                        )}
                      </button>
                    </SheetClose>
                  ))}
                </div>

                <div className="px-4 pb-4">
                  <a
                    href="tel:609-472-6590"
                    className="flex items-center justify-center gap-2 w-full bg-[#8ED8F8] text-[#1F2937] px-6 py-3.5 rounded-xl text-sm font-bold hover:bg-[#7cc8e8] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now — (609) 472-6590
                  </a>
                </div>

                <div className="mt-auto px-6 pb-8 pt-4 border-t border-gray-100">
                  <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-medium">
                    Follow Us
                  </p>
                  <div className="flex items-center gap-3">
                    <a
                      href="https://www.facebook.com/p/Happy-Scoops-61563536492463/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-[#1F2937] hover:bg-[#8ED8F8] hover:text-white transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-4 h-4" />
                    </a>
                    <a
                      href="https://www.instagram.com/happyscoops.icecream/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 text-[#1F2937] hover:bg-[#8ED8F8] hover:text-white transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}