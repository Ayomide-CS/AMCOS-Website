import React from 'react'
import './Contact.css'
import { FaMapMarkedAlt, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa'

const Contact = () => {
  return (
    <div className='contacts' id='contact'>
      <div className='allAddress'>
        <div className='contact-info'>
            <h3> <FaMapMarkedAlt/>Address</h3>
        <p>Ground floor Block 32, Bolaji Plaza Ikeja, Lagos. <br />
            HEAD OFFICE: No 86, Campbell Street, VI, Lagos.</p>

        <h3> <FaPhone/> Call Us</h3>
        <p>+234-00 000 000 000</p>
        <p>+234-00 000 000 000</p>
        <p>+234-00 000 000 000</p>

        <h3> <FaEnvelope/> Email Us</h3>
        <p>info@acomscoop.ng</p>

        <h3> <FaClock/> Open Hours:</h3>
        <p>Mon-Sat: 9AM - 5PM</p>
        </div>

        <div className='contact-form'>
            <input type="text" required placeholder='Your Name' required/>
            <input type="email" required placeholder='Your Email' required/>
            <input type="text" required placeholder='Subject' required/>
            <textarea rows={8} name="message" placeholder='Message' required />
            <button className='submitBtn'>Send Message</button>
        </div>
      </div>
    </div>
  )
}

export default Contact