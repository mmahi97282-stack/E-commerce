import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import MainContent from './components/Product'
import Footer from './components/Footer'
import Feedback from './components/Feedback'


function App() {

  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  )
}

export default App