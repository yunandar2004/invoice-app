import React from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import StaSection from './components/StaSection'
import Footer from './components/Footer'

const HomePage = () => {
  return (
    <div className='w-12/12 mx-auto'>
    <Header />
    <HeroSection />
    <StaSection />
    <Footer />
    </div>
  )
}

export default HomePage