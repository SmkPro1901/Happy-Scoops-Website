'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

interface MenuItem {
  name: string
  price: string
  description: string
}

interface Category {
  id: string
  label: string
  items: MenuItem[]
}

const categories: Category[] = [
  {
    id: 'featured',
    label: 'Featured Items',
    items: [
      {
        name: "Kids' Cup (1 Scoop)",
        price: '$4.25',
        description: 'One luscious scoop with your choice of toppings',
      },
      {
        name: 'Pup Cup',
        price: '$2.00',
        description: 'A small scoop of creamy vanilla for your furry friend',
      },
      {
        name: 'Water',
        price: '$1.00',
        description: 'Refreshing bottled water',
      },
    ],
  },
  {
    id: 'hand-dipped',
    label: 'Hand Dipped Ice Cream',
    items: [
      {
        name: 'Kids Cup (1 Scoop)',
        price: '$4.99',
        description: 'One scoop crowned with your choice of toppings',
      },
      {
        name: 'Regular Cup (2 Scoops)',
        price: '$5.99',
        description: 'Two luscious scoops with your choice of toppings',
      },
      {
        name: 'Large Cup (3 Scoops)',
        price: '$6.99',
        description: 'Three luscious scoops with your choice of toppings',
      },
      {
        name: 'Pint',
        price: '$9.99',
        description: 'Up to 3 options of our delicious flavors',
      },
      {
        name: 'Hand Dipped Ice Cream (Single)',
        price: '$5.50',
        description: 'Scooped to perfection! Kids, Regular, Large, or Pint',
      },
    ],
  },
  {
    id: 'soft-serve',
    label: 'Soft Serve',
    items: [
      {
        name: "Kids' Cup/Cone",
        price: '$3.25',
        description: 'Perfect portion for little ones',
      },
      {
        name: 'Regular Cup/Cone',
        price: '$4.25',
        description: 'Classic soft serve',
      },
      {
        name: 'Large Cup/Cone',
        price: '$5.25',
        description: 'Extra generous portion',
      },
      {
        name: 'Pint',
        price: '$7.25',
        description: 'Take home a pint of soft serve',
      },
      {
        name: 'Sweet Stack',
        price: '$8.63',
        description: '3 layers of ice cream and 3 layers of toppings',
      },
      {
        name: 'Sno Blast',
        price: '$7.30',
        description: 'Soft serve blended with any topping',
      },
      {
        name: 'Rootbeer Float',
        price: '$7.56',
        description: 'Classic root beer over vanilla soft serve',
      },
    ],
  },
  {
    id: 'milkshakes',
    label: 'Milkshakes',
    items: [
      {
        name: 'Milkshake (Soft Serve)',
        price: '$6.50',
        description: 'Creamy soft serve blended smooth',
      },
      {
        name: 'Milkshake (Hand Dip)',
        price: '$8.50',
        description: 'Your favorite hand-dipped flavor blended',
      },
      {
        name: 'Premium Milkshake',
        price: '$9.00',
        description: 'Up to 2 flavors mixed with candies',
      },
      {
        name: 'Ultimate Milkshake',
        price: '$11.00',
        description: 'Blended with mix-ins, whipped cream & cherry',
      },
    ],
  },
  {
    id: 'sundaes',
    label: 'Sundaes & Treats',
    items: [
      {
        name: 'Hand Dipped Sundae',
        price: '$8.50',
        description:
          'Up to 3 flavors, 2 toppings, whipped cream & cherry',
      },
      {
        name: 'Premium Sundae',
        price: '$10.30',
        description:
          'Piled high with your favorite flavor, 2 toppings, drizzle, whipped cream & cherry',
      },
    ],
  },
  {
    id: 'extras',
    label: 'Extras',
    items: [
      {
        name: 'Waffle Cone',
        price: '$2.00',
        description: 'Golden waffle cone for the perfect crunch',
      },
      {
        name: 'Cake Cone',
        price: '$1.15',
        description: 'Classic cake cone',
      },
      {
        name: 'Sugar Cone',
        price: '$1.32',
        description: 'Sweet, crunchy sugar cone',
      },
      {
        name: 'Chocolate Dipped Waffle Cone',
        price: '$2.60',
        description: 'Waffle cone dipped in rice chocolate',
      },
      {
        name: 'Pup Cup (Extra)',
        price: '$2.70',
        description: 'Dog-friendly vanilla ice cream treat',
      },
      {
        name: 'Water',
        price: '$1.00',
        description: 'Refreshing bottled water',
      },
    ],
  },
]

const menuItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      delay: i * 0.05,
      ease: 'easeOut',
    },
  }),
}

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' })
  const [activeCategory, setActiveCategory] = useState('featured')

  const activeItems = categories.find((c) => c.id === activeCategory)?.items ?? []

  return (
    <section id="menu" ref={sectionRef} className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-8 text-center"
        >
          <h2 className="font-bold text-3xl md:text-4xl text-[#1F2937]">
            Our Menu
          </h2>
          <p className="mt-3 text-gray-500 text-lg">
            Handcrafted treats made with love
          </p>
        </motion.div>

        {/* Notice banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 rounded-xl bg-[#FFF4D6] p-4 text-center text-sm text-amber-800"
        >
          <span role="img" aria-label="ice cream">
            {'\u{1F366}'}
          </span>{' '}
          A scoop of happiness — Many of our specialty flavors and custom
          creations are available in-store only. Ask us about seasonal favorites
          and limited-time offerings!
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="sticky top-0 z-10 -mx-4 border-b border-gray-100 bg-white/95 px-4 py-3 backdrop-blur-sm sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
        >
          <nav className="no-scrollbar flex gap-2 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#8ED8F8] text-[#1F2937]'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Menu items */}
        <div className="mt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
            >
              {activeItems.map((item, i) => (
                <motion.div
                  key={item.name}
                  custom={i}
                  variants={menuItemVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex justify-between items-start border-b border-gray-100 py-4 last:border-b-0"
                >
                  <div className="pr-4">
                    <h3 className="font-semibold text-[#1F2937]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      {item.description}
                    </p>
                  </div>
                  <span className="whitespace-nowrap font-bold text-lg text-[#8ED8F8]">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}