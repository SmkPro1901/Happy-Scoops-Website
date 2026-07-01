'use client'

import { useRef, useEffect, useState, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star, Quote, CheckCircle } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'

const reviews = [
  {
    name: 'Wendy Bradbury',
    stars: 5,
    text: 'Amazing small ice cream shop. Our server was so sweet and the ice cream is delicious. I opted for the build your own sundae which included 3 scoops of ice cream, 2 toppings, and drizzle of my choice. I\'ll be coming back here to satisfy my sweet tooth. Highly recommend.',
    verified: true,
  },
  {
    name: 'Nicole Maiese',
    stars: 5,
    text: 'By far our favorite place to get ice cream. From the warm and welcoming staff to the delicious options of many ways to have ice cream — this place is the absolute best.',
    verified: true,
  },
  {
    name: 'Ashlee',
    stars: 5,
    text: 'Cute little hidden gem of a place. The ice cream was delicious and the service was incredibly kind and welcoming.',
    verified: true,
  },
  {
    name: 'Eveline Dickens',
    stars: 5,
    text: 'Absolute charming and fun place to visit. Rich, creamy ice cream full of flavor and incredibly friendly service. This little spot is a gem.',
    verified: true,
  },
]

function ReviewCard({ review, index }: { review: typeof reviews[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex-[0_0_100%] min-w-0 px-2 sm:flex-[0_0_50%] md:flex-[0_0_calc(100%/3)]"
    >
      <div className="h-full rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
        <Quote className="mb-4 h-12 w-12 text-[#8ED8F8] opacity-30" />

        <div className="mb-4 flex gap-0.5">
          {Array.from({ length: review.stars }).map((_, i) => (
            <Star
              key={i}
              className="h-4 w-4 fill-current"
              style={{ color: '#F59E0B' }}
            />
          ))}
        </div>

        <p className="text-gray-600 leading-relaxed italic">
          &ldquo;{review.text}&rdquo;
        </p>

        <div className="mt-5 border-t border-gray-100 pt-4">
          <p className="font-semibold text-[#1F2937]">{review.name}</p>
          {review.verified && (
            <div className="mt-1.5 flex items-center gap-1.5">
              <CheckCircle className="h-3.5 w-3.5 text-green-500" />
              <span className="text-xs font-medium text-gray-400">
                Verified Customer
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    slidesToScroll: 1,
  })

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (index: number) => {
      if (emblaApi) emblaApi.scrollTo(index)
    },
    [emblaApi]
  )

  // Auto-play
  useEffect(() => {
    if (!emblaApi) return
    const timer = setInterval(() => {
      scrollNext()
    }, 5000)
    return () => clearInterval(timer)
  }, [emblaApi, scrollNext])

  // Track selected index for dots
  useEffect(() => {
    if (!emblaApi) return
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }
    emblaApi.on('select', onSelect)
    onSelect()
    return () => {
      emblaApi.off('select', onSelect)
    }
  }, [emblaApi])

  // Number of dots = number of slides
  const dotCount = reviews.length

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="bg-[#F9FAFB] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="font-bold text-3xl md:text-4xl text-[#1F2937]">
            What Our Guests Say
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Don&apos;t just take our word for it
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {reviews.map((review, index) => (
                <ReviewCard key={review.name} review={review} index={index} />
              ))}
            </div>
          </div>

          {/* Navigation dots */}
          <div className="mt-8 flex justify-center gap-2">
            {Array.from({ length: dotCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === selectedIndex
                    ? 'w-8 bg-[#8ED8F8]'
                    : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}