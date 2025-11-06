import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero'
import Specialities from './Components/Specialities'
import InClinicCarousel from './Components/InClinicCarousel'
import Articles from './Components/Articles'
import Testimonials from './Components/Testimonials'
import AppDownload from './Components/AppDownload'
import Footer from './Components/Footer'
import Login from './Components/Login'
import Register from './Components/Register'

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>
        <Hero />
        <Specialities />
        <InClinicCarousel />
        <Articles />
        <Testimonials />
        <AppDownload />
        <Footer />
      </main>
    </div>
  )
}

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  )
}

export default App