import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [formData, setFormData] = useState({
    emailOrMobile: '',
    password: '',
    rememberMe: true,
    loginWithOTP: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Login submitted:', formData)
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Section */}
      <div className="hidden lg:flex lg:w-1/2 h-screen">
        <img
          src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=800&h=600&fit=crop&q=80"
          alt="Healthcare and medical services illustration"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">
          <div className="flex space-x-4 sm:space-x-6 mb-6 sm:mb-8">
            <Link
              to="/login"
              className="text-base sm:text-lg font-semibold text-blue-600 border-b-2 border-blue-600 pb-2"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-base sm:text-lg font-semibold text-gray-500 hover:text-gray-700 pb-2"
            >
              Register
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="emailOrMobile"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Mobile Number / Email ID
                </label>
                <input
                  type="text"
                  id="emailOrMobile"
                  name="emailOrMobile"
                  value={formData.emailOrMobile}
                  onChange={handleChange}
                  placeholder="Mobile Number / Email ID"
                  className="w-full px-4 py-3 border border-blue-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required={!formData.loginWithOTP}
                  disabled={formData.loginWithOTP}
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0">
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                  />
                  <label
                    htmlFor="rememberMe"
                    className="ml-2 block text-xs sm:text-sm text-gray-700"
                  >
                    Remember me for 30 days
                  </label>
                </div>
                <Link
                  to="/forgot-password"
                  className="text-xs sm:text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="loginWithOTP"
                  name="loginWithOTP"
                  checked={formData.loginWithOTP}
                  onChange={handleChange}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="loginWithOTP"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Login with OTP instead of password
                </label>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors duration-200 shadow-md hover:shadow-lg"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

