
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

import Hero from '../components/hero.jsx'
import About from '../components/about.jsx'
import Skills from '../components/skills.jsx'
import Projects from '../components/projects.jsx'
import Certificates from '../components/certificates.jsx'
import Gettouch from '../components/getintouch.jsx'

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

      <section  data-aos="zoom-in-up">
        <Skills />
      </section>

      <section  data-aos="fade-up">
        <Projects />
      </section>

      <section  data-aos="fade-up">
        <Certificates />
      </section>

      <section data-aos="fade-up">
        <Gettouch />
      </section>
    </div>
  )
}

export default home


