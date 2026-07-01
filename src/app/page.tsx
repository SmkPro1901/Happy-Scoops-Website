'use client'

import Navbar from '@/components/happy-scoops/Navbar'
import ScrollProgress from '@/components/happy-scoops/ScrollProgress'
import HeroSection from '@/components/happy-scoops/HeroSection'
import FeaturedTreats from '@/components/happy-scoops/FeaturedTreats'
import TrustSection from '@/components/happy-scoops/TrustSection'
import ReviewsSection from '@/components/happy-scoops/ReviewsSection'
import MenuSection from '@/components/happy-scoops/MenuSection'
import GallerySection from '@/components/happy-scoops/GallerySection'
import FlavorsSection from '@/components/happy-scoops/FlavorsSection'
import FacebookSection from '@/components/happy-scoops/FacebookSection'
import AboutSection from '@/components/happy-scoops/AboutSection'
import VisitSection from '@/components/happy-scoops/VisitSection'
import Footer from '@/components/happy-scoops/Footer'
import BackToTop from '@/components/happy-scoops/BackToTop'
import MobileCTA from '@/components/happy-scoops/MobileCTA'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturedTreats />
        <TrustSection />
        <ReviewsSection />
        <MenuSection />
        <GallerySection />
        <FlavorsSection />
        <FacebookSection />
        <AboutSection />
        <VisitSection />
      </main>
      <Footer />
      <BackToTop />
      <MobileCTA />
    </div>
  )
}