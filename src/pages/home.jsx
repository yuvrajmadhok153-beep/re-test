
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Hero from '../components/hero.jsx'
import About from '../components/about.jsx'
import Footer from '../components/footer.jsx'

const home = () => {

  useEffect(() => {
    AOS.init({
      duration: 2000,
      // once: true
    })

  }, [])
  return (
    <div className='capitalize'>

      <section  data-aos="fade-up">
        <Hero />
      </section>

      <section  data-aos="fade-up">
        <About />
      </section>

      <section data-aos="fade-up">
        <Footer />
      </section>
    </div>
  )
}

export default home


