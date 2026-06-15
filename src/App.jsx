import React from 'react'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import WhyChooseMe from './components/WhyChooseMe'
import Results from './components/Results'
import CaseStudies from './components/CaseStudies'
import Testimonials from './components/Testimonials'
import Blog from './components/Blog'
import CtaBanner from './components/CtaBanner'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseMe />
      <Results />
      <CaseStudies />
      <Testimonials />
      <Blog />
      <CtaBanner />
      <Contact />
      <Footer />
    </>
  )
}

export default App
