import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import MasterClass from './components/MasterClass'
import PortfolioCarousel from './components/PortfolioCarousel'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
       <Header />
       <Hero />
       <About/>
       <MasterClass />
       <PortfolioCarousel />
       <Footer />
    </div>
  )
}

export default App