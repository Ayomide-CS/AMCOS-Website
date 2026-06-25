import React from 'react'
import './About.css'
import loan from '../../assets/loan.jpg'

const About = () => {
  return (
       <div className='about' id='about'>
      <div className='about-pic'>
        <img src={loan} alt="about" />  
      </div>
      <div className='about-word'>
        <h3>Leading Cooperative Society in Lagos State</h3>
        <p> <b>Ayomide Multipurpose Cooperative Society (AMCOS)</b> 
        s a trusted member-focused cooperative dedicated to empowering individuals through financial growth, shared prosperity, and sustainable opportunities. 
        With a growing community of members from diverse professions and backgrounds, AMCOMS is committed to improving the economic well-being of every member through innovative cooperative services.</p>
        <ul>
        <li>Open and voluntary membership for individuals committed to financial empowerment and community development.</li>
        <li>Member-owned and democratically governed, ensuring every member has an equal voice in decision-making.</li>
        <li>Flexible savings, thrift, and credit facilities designed to help members achieve their personal and financial goals.</li>
        <li>Investment opportunities in real estate, land acquisition, and other wealth-building ventures.</li>
        <li>Affordable access to quality goods, services, and cooperative benefits that enhance members' lifestyles and financial security.</li>
        </ul>
      </div>
    </div>
  )
}

export default About
