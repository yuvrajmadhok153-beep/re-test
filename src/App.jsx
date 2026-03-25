import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/navbar.jsx'
import Home from './pages/home.jsx'

const App = () => {
  return (
    <div className='capitalize'>
      <Navbar />
      <Routes>
        <Route path='/'  element={<Home />}></Route>
      </Routes>
    </div>
  )
}

export default App

