import React from 'react'
import {
  dwebInstantVideoConsultation,
  dwebFindDoctors,
  labTests,
  surgeries2b,
} from '../assets'
import { LocationEdit } from 'lucide-react'

function ServiceCard({ image, title, subtitle }) {
  return (
    <div className="bg-white rounded-xl sm:rounded-2xl shadow-md overflow-hidden w-full sm:w-auto">
      <div className="h-32 sm:h-45 bg-gray-300 flex items-end justify-center">
        <img src={image} alt={title} className="h-24 sm:h-40 object-contain" />
      </div>
      <div className="p-3 sm:p-4">
        <h3 className="font-semibold text-base sm:text-xl leading-6 text-gray-800">{title}</h3>
        <p className="text-xs sm:text-sm text-gray-500 mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <div className="mb-8 sm:mb-12">
          <div className="flex items-center gap-2 sm:gap-4 w-full justify-center">
            <div className="flex items-center bg-white border rounded-md px-3 py-2 shadow-sm w-full sm:hidden">
              <input
                className="flex-1 outline-none text-gray-700 text-sm"
                placeholder="Search doctors, clinics, hospitals, etc."
                aria-label="search"
              />
            </div>
            <div className="hidden sm:flex items-center bg-white border rounded-md px-3 py-2 shadow-sm w-3/4">
              <div className="text-gray-500 mr-3"><LocationEdit className="w-5 h-5"/></div>
              <input
                className="flex-1 outline-none text-gray-700 text-base"
                placeholder="Pune"
                aria-label="location"
              />
              <div className="border-l h-6 mx-3" />
              <input
                className="flex-2 outline-none text-gray-700 text-base"
                placeholder="Search doctors, clinics, hospitals, etc."
                aria-label="search"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <ServiceCard
            image={dwebInstantVideoConsultation}
            title="Instant Video Consultation"
            subtitle="Connect within 60 secs"
          />
          <ServiceCard image={dwebFindDoctors} title="Find Doctors Near You" subtitle="Confirmed appointments" />
          <ServiceCard image={labTests} title="Lab Tests" subtitle="Safe and trusted lab tests" />
          <ServiceCard image={surgeries2b} title="Surgeries" subtitle="Safe and trusted surgery centers" />
        </div>
      </div>
    </section>
  )
}
