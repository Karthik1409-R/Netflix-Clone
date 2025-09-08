import React from 'react'
import Header from '../components/HomePage/Hero'
import Hero from '../components/HomePage/Header'
import MoviesRow2 from '../components/HomePage/MoviesRow2'
import MoviesRow1 from '../components/HomePage/MoviesRow1'
import MoviesRow3 from '../components/HomePage/MoviesRow3'
import MoviesRow4 from '../components/HomePage/MoviesRow4'
import Footer from '../components/HomePage/Footer'

export default function page() {
  return (
    <div className='bg-black overflow-x-auto'>
    
      <Header />
      <Hero />
      <div className="mt-10">
        <MoviesRow2 />
      </div>
      <div className='mt-10'>
        <MoviesRow1 />
      </div>
      <div className='mt-10'>
        <MoviesRow3 />
      </div>
      <div className='mt-10'>
        <MoviesRow4 />
      </div>
      <Footer />
    </div>
  )
}

