import React, { useState } from 'react'
import { dwebInstantVideoConsultation, practoLogo } from '../assets'

export default function AppDownload() {
  const [phone, setPhone] = useState('')

  function sendSMS() {
    // placeholder: we'll just clear the field for now
    setPhone('')
    alert('Mock: SMS link sent (demo)')
  }

  return (
    <section className="bg-gray-50 py-8 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center">
        <div className="flex items-center justify-center order-2 md:order-1">
          <div className="w-48 sm:w-64 h-72 sm:h-96 border-4 border-blue-700 rounded-xl sm:rounded-2xl relative bg-white">
            {/* keep overflow-hidden on inner wrapper so main image is clipped to rounded corners,
                but allow the small logo to overflow the outer frame */}
            <div className="w-full h-full overflow-hidden rounded-xl sm:rounded-2xl">
              <img src={dwebInstantVideoConsultation} alt="app-screen" className="w-full h-full object-cover" />
            </div>

            <div className="absolute -right-4 sm:-right-6 -top-4 sm:-top-6 w-16 h-20 sm:w-24 sm:h-32 rounded-md overflow-hidden shadow-md bg-white z-10">
              <img src={practoLogo} alt="small" className="w-full h-full object-contain p-1 sm:p-2" />
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2">
          <h2 className="text-2xl sm:text-3xl font-semibold text-gray-800">Download the Practo app</h2>
          <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base">Access video consultation with India's top doctors on the Practo app. Connect with doctors online, available 24/7, from the comfort of your home.</p>

          <div className="mt-4 sm:mt-6">
            <label className="block text-sm font-medium text-gray-700">Get the link to download the app</label>
            <div className="mt-3 flex flex-col sm:flex-row gap-3">
              <div className="flex items-center border rounded-md overflow-hidden flex-1">
                <span className="px-2 sm:px-3 text-gray-700 text-sm sm:text-base">+91</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" className="px-2 sm:px-3 py-2 outline-none flex-1 text-sm sm:text-base" />
              </div>
              <button onClick={sendSMS} className="px-4 py-2 bg-cyan-400 text-white rounded text-sm sm:text-base whitespace-nowrap">Send SMS</button>
            </div>
          </div>

          <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button className="px-4 py-3 bg-black text-white rounded flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 7 7 13 7 13s7-6 7-13c0-3.87-3.13-7-7-7z"/></svg>
              Google Play
            </button>

            <button className="px-4 py-3 bg-black text-white rounded flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 sm:h-5 sm:w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 7 7 13 7 13s7-6 7-13c0-3.87-3.13-7-7-7z"/></svg>
              App Store
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
