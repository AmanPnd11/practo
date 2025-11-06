import React, { useState } from 'react'
import { practoLogo, reactLogo, mentalWellness12 } from '../assets'

const items = [
  {
    id: 1,
    text: 'Very helpful. Far easier than doing same things on computer. Allows quick and easy search with speedy booking. Even maintains history of doctors visited.',
    name: 'Amit Sharma',
    avatar: practoLogo,
  },
  {
    id: 2,
    text: 'Great experience — booking and video consult both worked smoothly. Doctors were professional and timely.',
    name: 'Priya Kapoor',
    avatar: reactLogo,
  },
  {
    id: 3,
    text: 'Excellent app — I could get a reliable appointment quickly and manage records easily.',
    name: 'Rahul Mehta',
    avatar: mentalWellness12,
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)

  function prev() {
    setIndex((i) => (i <= 0 ? items.length - 1 : i - 1))
  }

  function next() {
    setIndex((i) => (i >= items.length - 1 ? 0 : i + 1))
  }

  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-800 mb-4 sm:mb-6">What our users have to say</h2>

        <div className="relative">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 sm:p-2 shadow-sm z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="px-6 sm:px-8 md:px-12">
            <p className="text-base sm:text-lg md:text-2xl text-gray-800 leading-relaxed">{items[index].text}</p>

            <div className="mt-4 sm:mt-6 flex items-center justify-center gap-3">
              <img src={items[index].avatar} alt={items[index].name} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-100 p-1" />
              <div className="text-xs sm:text-sm font-medium text-gray-800">{items[index].name}</div>
            </div>

            <div className="mt-4 sm:mt-6 flex items-center justify-center gap-2 sm:gap-3">
              {items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full ${i === index ? 'bg-cyan-300' : 'bg-gray-200'}`}
                />
              ))}
            </div>
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 bg-white rounded-full p-1.5 sm:p-2 shadow-sm z-10"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 sm:h-6 sm:w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
