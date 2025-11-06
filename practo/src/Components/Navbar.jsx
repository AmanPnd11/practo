import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { practoLogo } from '../assets'

const NavLink = ({ children, to = '#', onClick }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium block"
  >
    {children}
  </Link>
)

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-neutral-300 bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-4 sm:space-x-6">
          <Link to="/" className="flex items-center">
            <img src={practoLogo} alt="Practo" className="h-6 sm:h-8 w-auto" />
          </Link>

          <nav className="hidden md:flex items-center">
            <NavLink>Find Doctors</NavLink>
            <NavLink>Video Consult</NavLink>
            <NavLink>Lab Tests</NavLink>
            <NavLink>Surgeries</NavLink>
          </nav>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="hidden lg:flex items-center space-x-3 text-sm text-gray-600">
            <select className="border-none bg-transparent text-gray-600 cursor-pointer">
                <option>For Corporates</option>
                <option>Health & wellness</option>
                <option>Group Insurance</option>
            </select>
            <select className="border-none bg-transparent text-gray-600 cursor-pointer">
                <option>For Providers</option>
                <option>Practo Assured</option>
                <option>Practo Prime</option>
                <option>Software for Providers</option>
                <option>List your Practice for free</option>
                <option>ABDM</option>  
            </select>
            <select className="border-none bg-transparent text-gray-600 cursor-pointer">
                <option>Security & help</option>
                <option>Data Security</option>
                <option>Help</option>   
            </select>
          </div>

          <Link
            to="/login"
            className="px-3 sm:px-4 py-2 border border-gray-300 rounded text-xs sm:text-sm text-gray-700 hover:text-blue-500 transition-colors duration-150 hover:border-blue-500 whitespace-nowrap"
          >
            Login / Signup
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-neutral-300 bg-white">
          <nav className="px-4 py-4 space-y-2">
            <NavLink onClick={() => setIsMenuOpen(false)}>Find Doctors</NavLink>
            <NavLink onClick={() => setIsMenuOpen(false)}>Video Consult</NavLink>
            <NavLink onClick={() => setIsMenuOpen(false)}>Lab Tests</NavLink>
            <NavLink onClick={() => setIsMenuOpen(false)}>Surgeries</NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
