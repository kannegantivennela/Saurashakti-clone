import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from '../pages/Home'
import About from '../pages/About'
import Services from '../pages/Services'
import HVPage from '../pages/HVPage'
import PVPage from '../pages/PVPage'
import AuditPage from '../pages/AuditPage'
import Blog from '../pages/Blog'
import Gallery from '../pages/Gallery'
import ContactUs from '../pages/ContactUs'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/services" element={<Services />} />
      <Route path='/services/hv' element={<HVPage/>} />
      <Route path='/services/pvenergy' element={<PVPage />} />
      <Route path='/services/energyaudit' element={<AuditPage />} />
      <Route path="/blog" element={<Blog/>} />
      <Route path="/gallery" element={<Gallery/>} />
      <Route path="/contact" element={<ContactUs/>} />
      
    </Routes>
  )
}

export default AppRoutes
