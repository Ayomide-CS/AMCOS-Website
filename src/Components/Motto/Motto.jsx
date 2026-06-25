import React from 'react'
import './Motto.css'

import { FaEye, FaBullseye, FaQuoteLeft, FaSmile } from 'react-icons/fa'


const Motto = () => {
  return (
    <div className='motto'>

      <div className='spread1'>
        <FaEye className='icon' />
        <h3>Vision</h3>
        <p>
          To be a leading cooperative society empowering Lagos State Government staff
          with sustainable financial security, personal growth, and resilience.
        </p>
      </div>

      <div className='spread1' id='motto'>
        <FaBullseye className='icon' />
        <h3>Mission</h3>
        <p>
          To build an emotionally stable and economically balanced member who will
          live a comfortable life after retirement.
        </p>
      </div>

      <div className='spread1'>
        <FaQuoteLeft className='icon' />
        <h3>Motto</h3>
        <p>Each For All, All For Each</p>
      </div>

      <div className='spread1'>
        <FaSmile className='icon' />
        <h3>Owo Idunu, Erin Alayo</h3>
        <p>Joyful Money, Happy Living</p>
      </div>

    </div>

  )
}

export default Motto