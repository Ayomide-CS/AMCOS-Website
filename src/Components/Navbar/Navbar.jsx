import React, { useState } from 'react'
import './Navbar.css'
import { FaPhone, FaEnvelope, FaBars, FaTimes } from 'react-icons/fa'
import { FaFacebook, FaInstagram } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import logo from '../../assets/logo.jpg'
import { Link } from 'react-scroll'

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false)

  const closeMenu = () => {
    setMobileMenu(false)
  }

  return (
    <div className='container' id='navbar'>
      <div className='first'>
        <p> <FaEnvelope /> info@amcom.co.ng <FaPhone /> +234-00 000 000 000</p>
        <ul>
          <li><FaXTwitter /></li>
          <li><FaFacebook /></li>
          <li><FaInstagram /></li>
        </ul>
      </div>

      <div className='second'>
        <div className='brand'>
          <img src={logo} alt="logo" className='logo' />
          <h3>
            Ayomide Multipurpose <br />
            Cooperative Society (AMCOS)
          </h3>
        </div>

        <nav className={mobileMenu ? 'active' : ''}>
          <ul>
            <li>
              <Link
                to="hero"
                smooth={true}
                duration={500}
                className='home'
                onClick={closeMenu}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                to="about"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={closeMenu}
              >
                About Us
              </Link>
            </li>

            <li>
              <Link
                to="service"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={closeMenu}
              >
                Services
              </Link>
            </li>

            <li>
              <Link
                to="executive"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={closeMenu}
              >
                Past Excos
              </Link>
            </li>

            <li>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={closeMenu}
              >
                Contact
              </Link>
            </li>

            <li className='login'>
              <Link
                to="contact"
                smooth={true}
                duration={500}
                offset={-80}
                onClick={closeMenu}
              >
                Login
              </Link>
            </li>

            <li className='join'>
              Join Us
            </li>
          </ul>
        </nav>

        <div
          className='menu-icon'
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </div>
  )
}

export default Navbar