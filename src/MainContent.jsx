import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Feedback from './Feedback'
import Product from './Product'

function MainContent() {
  return (
    <div className="main-content common">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/products" element={<Product />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default MainContent