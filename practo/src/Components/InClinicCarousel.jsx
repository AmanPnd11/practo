import React, { useEffect, useState } from 'react'
import {
  surgeries2b,
  labTests,
  dwebFindDoctors,
  dwebInstantVideoConsultation,
  reactLogo,
  practoLogo,
  coughing,
  acne,
  mentalWellness12,
} from '../assets'

const cards = [
  {
    id: 1,
    title: 'General surgeon',
    subtitle: 'Need to get operated? Find the right surgeon',
    image1: surgeries2b,
    
  },
  {
    id: 2,
    title: 'Orthopedist',
    subtitle: 'For Bone and Joints issues, spinal injuries and more',
    image1: dwebFindDoctors,
  },
  {
    id: 3,
    title: 'General physician',
    subtitle: 'Find the right family doctor in your neighborhood',
    image1: practoLogo,
  },
  {
    id: 4,
    title: 'Pediatrician',
    subtitle: 'Child Specialists and Doctors for Infant',
    image1: coughing,
  },
  {
    id: 5,
    title: 'Dentist',
    subtitle: 'Teething troubles? Schedule a dental checkup',
    image1: acne,
  },
  {
    id: 6,
    title: 'Gynecologist/Obstetrician',
    subtitle: 'Explore for women’s health, pregnancy and infertility treatments',
    image1: labTests,
  },
  {
    id: 7,
    title: 'Dietitian/Nutrition',
    subtitle: 'Get guidance on eating right, weight management and sports nutrition',
    image1: dwebInstantVideoConsultation,
  },
  {
    id: 8,
    title: 'Physiotherapist',
    subtitle: 'Pulled a muscle? Get it treated by a trained physiotherapist',
    image1: practoLogo,
  },
]

export default function InClinicCarousel() {
  const [start, setStart] = useState(0)
  const [visibleCount, setVisibleCount] = useState(4)

  useEffect(() => {
    function update() {
      const w = window.innerWidth
      if (w < 640) setVisibleCount(1)
      else if (w < 1024) setVisibleCount(2)
      else setVisibleCount(4)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const maxStart = Math.max(0, cards.length - visibleCount)

  function prev() {
    setStart((s) => Math.max(0, s - 1))
  }

  function next() {
    setStart((s) => Math.min(maxStart, s + 1))
  }

  // clamp start when visibleCount changes (so we don't leave start out-of-range)
  useEffect(() => {
    setStart((s) => Math.min(s, Math.max(0, cards.length - visibleCount)))
  }, [visibleCount])

  // slice the cards according to start and visibleCount
  const visible = cards.slice(start, Math.min(cards.length, start + visibleCount))

  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-start justify-between mb-4 sm:mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">Book an appointment for an in-clinic consultation</h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">Find experienced doctors across all specialties</p>
          </div>
        </div>

        <div className="relative">
          {/* Left button */}
          <button
            onClick={prev}
            disabled={start === 0}
            aria-label="Previous"
            className={`absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 sm:p-3 shadow-md ${
              start === 0 ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.293 16.293a1 1 0 010-1.414L15.586 11H4a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 111.414-1.414l5 5a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {visible.map((cardItem) => (
              <div
                key={cardItem.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer overflow-hidden"
              >
                <div className="h-40 sm:h-48 bg-gray-100 flex items-center justify-center">
                  <img
                    src={cardItem.image1}
                    alt={cardItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-1 sm:mb-2">
                    {cardItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {cardItem.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right button */}
          <button
            onClick={next}
            disabled={start >= maxStart}
            aria-label="Next"
            className={`absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 sm:p-3 shadow-md ${
              start >= maxStart ? 'opacity-40 cursor-not-allowed' : ''
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5 text-gray-700" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.707 3.707a1 1 0 010 1.414L4.414 9H16a1 1 0 110 2H4.414l3.293 3.293a1 1 0 01-1.414 1.414l-5-5a1 1 0 010-1.414l5-5a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}


