import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import Home from './pages/home.jsx'
import About from './components/about.jsx'
import Footer from './components/footer.jsx'

const App = () => {
  return (
    <div className='capitalize'>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path="/about" element={<About />} />
        <Route path="/footer" element={<Footer />} />
      </Routes>
    </div>
  )
}

export default App

