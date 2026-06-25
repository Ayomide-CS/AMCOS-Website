import React from 'react'
import './Services.css'
import { FaArrowRight, FaPiggyBank, FaMoneyCheckAlt, FaChartLine, FaHome, FaTools, FaCar} from 'react-icons/fa'

const Services = () => {
  return (
    <div className='service' id='service'>
      <div className='save'>
        <FaPiggyBank className='service-icon' />
        <h2>Savings</h2>
        <p>Flexible savings plans to secure your future.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>

      <div className='save'>
        <FaMoneyCheckAlt className='service-icon' />
        <h2>Loans</h2>
        <p>Affordable loans with reasonable interest rates.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>

       <div className='save'>
        <FaChartLine className='service-icon'/>
        <h2>Investment</h2>
        <p>High-yield investment opportunities in real estate & ventures.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>

      <div className='save'>
        <FaHome className='service-icon'/>
        <h2>Properties</h2>
        <p>Land & property acquisition assistance.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>
      
      <div className='save'>
        <FaTools className='service-icon'/>
        <h2>Equipments</h2>
        <p>Household equipment financing.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>
      
      <div className='save'>
        <FaCar className='service-icon'/>
        <h2>Vehicle Aquisition</h2>
        <p>Easy vehicle acquisition plans.</p>
        <ul>
          <li> <FaArrowRight/> </li>
        </ul>
      </div>
      
    </div>
  )
}

export default Services