import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Title from './Components/Title/Title'
import Motto from './Components/Motto/Motto'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import Executives from './Components/Executives/Executives'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <div className="containerr">
        <Motto/>
      <Title title="About Us" subtitle="Learn more about our cooperative society"/>
      <About/>
      <Title title="Our Services" subtitle="Empowering members with diverse financial solutions"/>
      <Services/>
      <Title title="Past Executives"/>
      <Executives/>
      <Title title="Contact"/>
      <Contact/>     
      </div>
      <Footer/> 
    </div>
  )
}

export default App