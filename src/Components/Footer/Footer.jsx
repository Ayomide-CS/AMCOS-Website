import React from 'react'
import './Footer.css'
import logo from '../../assets/logo.jpg'
import { FaXTwitter, FaFacebook, FaInstagram } from 'react-icons/fa6'

const Footer = () => {
  return (
    <footer className='footers' id='footer'>
      <div className='footer-brand'>
            <img src={logo} alt="" />
            <p>Building financial freedom and resilience for all.</p>
            <ul className='social-links'>
                <li><FaXTwitter aria-hidden="true" /></li>
                <li><FaFacebook aria-hidden="true" /></li>
                <li><FaInstagram aria-hidden="true" /></li>
            </ul>
      </div>
      <div className="useful">
        <h3>Useful Links</h3>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Services</li>
                <li>Terms of services</li>
            </ul>
      </div>

      <div className="useful">
        <h3>Our Services</h3>
            <ul>
                <li>Loans</li>
                <li>Procurement</li>
                <li>Savings & Contributions</li>
                <li>Marketing</li>
            </ul>
      </div>

      <div className="copyrights">
        <p>&copy; Copyright AMCOS. All Rights Reserved. Designed by Ayomide Olowosoyo</p>
      </div>
    </footer>
  )
}

export default Footer