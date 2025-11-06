import React from 'react'
import {
  topSpecialityPediatric,
  acne,
  topSpecialitySexology,
  coughing,
  mentalWellness12,
} from '../assets'

const cards = [
  {
    id: 1,
    title: 'Period doubts or Pregnancy',
    image: topSpecialityPediatric,
  },
  {
    id: 2,
    title: 'Acne, pimple or skin issues',
    image: acne,
  },
  {
    id: 3,
    title: 'Performance issues in bed',
    image: topSpecialitySexology,
  },
  {
    id: 4,
    title: 'Cold, cough or fever',
    image: coughing,
  },
  {
    id: 5,
    title: 'Child not feeling well',
    image: topSpecialityPediatric,
  },
  {
    id: 6,
    title: 'Depression or anxiety',
    image: mentalWellness12,
  },
]

function Card({ item }) {
  return (
    <div className="flex flex-col items-center text-center px-2 sm:px-4">
      <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-gray-100 flex items-center justify-center shadow-sm">
        <img src={item.image} alt={item.title} className="w-14 h-14 sm:w-20 sm:h-20 object-contain" />
      </div>
      <div className="mt-2 sm:mt-4 text-xs sm:text-sm font-medium text-gray-800 leading-snug">{item.title}</div>
      <a href="#" className="mt-1 sm:mt-2 text-xs sm:text-sm text-cyan-500 font-medium">CONSULT NOW</a>
    </div>
  )
}

export default function Specialities() {
  return (
    <section className="bg-white py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-start justify-between mb-6 sm:mb-8 gap-4">
          <div className="flex-1">
            <h2 className="text-3xl sm:text-2xl lg:text-5xl font-semibold text-gray-800">Consult top doctors online for any health concern</h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base">Private online consultations with verified doctors in all specialists</p>
          </div>
          <div className="w-full sm:w-auto">
            <button className="w-full sm:w-auto px-4 py-2 border border-cyan-300 text-cyan-600 rounded text-sm sm:text-base">View All Specialities</button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
          {cards.map((c) => (
            <Card key={c.id} item={c} />
          ))}
        </div>
      </div>
    </section>
  )
}
