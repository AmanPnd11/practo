import React from 'react'
import { practoLogo } from '../assets'

const columns = [
  {
    title: 'Practo',
    items: ['About', 'Blog', 'Careers', 'Press', 'Contact Us'],
  },
  {
    title: 'For patients',
    items: [
      'Search for doctors',
      'Search for clinics',
      'Search for hospitals',
      'Book Diagnostic Tests',
      'Book Full Body Checkups',
      'Practo Plus',
      'Covid Hospital listing',
      'Practo Care Clinics',
      'Read health articles',
      'Read about medicines',
      'Practo drive',
      'Health app',
    ],
  },
  {
    title: 'For doctors',
    items: ['Practo Profile'],
  },
  {
    title: 'For clinics',
    items: ['Ray by Practo', 'Practo Reach', 'Ray Tab', 'Practo Pro'],
  },
  {
    title: 'For hospitals',
    items: ['Insta by Practo', 'Qikwell by Practo', 'Practo Profile', 'Practo Reach', 'Practo Drive'],
  },
  {
    title: 'More',
    items: ['Help', 'Developers', 'Privacy Policy', 'Terms & Conditions', 'PCS T&C', 'Healthcare Directory', 'Practo Health Wiki'],
  },
  {
    title: 'Social',
    items: ['Facebook', 'Twitter', 'LinkedIn', 'Youtube', 'Github'],
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#24317a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 lg:gap-8">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-semibold mb-2 sm:mb-3 text-sm sm:text-base">{col.title}</h4>
              <ul className="text-xs sm:text-sm space-y-1 sm:space-y-2">
                {col.items.map((it) => (
                  <li key={it} className="opacity-90 hover:opacity-100 cursor-pointer">{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-12 text-center">
          <img src={practoLogo} alt="practo" className="mx-auto h-8 sm:h-12 brightness-0 invert" />
          <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-white/80">Copyright © 2017, Practo. All rights reserved.</div>
        </div>
      </div>
    </footer>
  )
}
