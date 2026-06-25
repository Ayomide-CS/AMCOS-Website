import React from 'react'
import './Hero.css'
import AY from '../../assets/AY.jpg'
import { FaArrowRight } from 'react-icons/fa6'

const Hero = () => {
  return (
    <div className='hero' id='hero'>
      <div className='hero-content'>
        <span>Welcome to</span>
        <h1>AMCOS</h1>

        <p>
          Building financial freedom and resilience for All
        </p>

        <button className='btn'>Get Started <FaArrowRight/> </button>
      </div>

      <div className='hero-image'>
        <div className='president-card'>
          <img src={AY} alt="President" className='president' />

          <h3>Mr. Ayomide Olowosoyo</h3>
          <p>The President</p>
        </div>
      </div>
    </div>
  )
}

export default Hero