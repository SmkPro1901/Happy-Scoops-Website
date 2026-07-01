'use client'

import Image from 'next/image'
import {
  Facebook,
  Instagram,
  Phone,
  MapPin,
  Mail,
  ExternalLink,
  Truck,
} from 'lucide-react'

const quickLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About Us', href: '#about' },
  { label: 'Visit Us', href: '#visit' },
]

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/p/Happy-Scoops-61563536492463/',
    icon: Facebook,
    color: 'hover:bg-[#1877F2]',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/happyscoops.icecream/',
    icon: Instagram,
    color: 'hover:bg-[#E4405F]',
  },
  {
    label: 'DoorDash',
    href: 'https://www.doordash.com/en/store/happy-scoops-voorhees-32369695/49521347/',
    icon: Truck,
    color: 'hover:bg-[#FF3008]',
  },
  {
    label: 'Uber Eats',
    href: 'https://www.ubereats.com/store/happy-scoops-300-white-horse-rd/hdKPOoG-WXyGSywVU2cOug',
    icon: Truck,
    color: 'hover:bg-[#06C167]',
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#1F2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/happy scoops logo.png"
                alt="Happy Scoops Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-bold text-lg">Happy Scoops Ice Cream</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Bringing Happiness, One Scoop at a Time
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Quick Links
            </h4>
            <nav aria-label="Footer navigation">
              <ul className="space-y-2.5">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-[#8ED8F8] transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">
                  300 White Horse Rd,<br />
                  Voorhees Township, NJ 08043
                </span>
              </li>
              <li>
                <a
                  href="tel:609-472-6590"
                  className="flex items-center gap-2.5 text-gray-400 hover:text-[#8ED8F8] transition-colors duration-200 text-sm"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  609-472-6590
                </a>
              </li>
              <li>
                <a
                  href="mailto:happyscoopsllc@gmail.com"
                  className="flex items-center gap-2.5 text-gray-400 hover:text-[#8ED8F8] transition-colors duration-200 text-sm"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  happyscoopsllc@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-gray-300 ${link.color} hover:text-white transition-all duration-200`}
                    aria-label={link.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
            <div className="mt-6 space-y-2">
              <a
                href="https://www.doordash.com/en/store/happy-scoops-voorhees-32369695/49521347/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-gray-400 hover:text-[#8ED8F8] transition-colors duration-200 text-sm"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                DoorDash
              </a>
              <a
                href="https://www.ubereats.com/store/happy-scoops-300-white-horse-rd/hdKPOoG-WXyGSywVU2cOug"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-gray-400 hover:text-[#8ED8F8] transition-colors duration-200 text-sm"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Uber Eats
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Happy Scoops LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}