import React from 'react'
import './Executives.css'
import program1 from '../../assets/program1.jpg'
import program2 from '../../assets/program2.jpg'
import program3 from '../../assets/program3.jpg'
import test2 from '../../assets/test2.jpg'
import test3 from '../../assets/test3.jpg'
import test4 from '../../assets/test4.jpg'


const Executives = () => {
  return (
    <div className='executives' id='executive'>
      <div className='executive'>
        <img src={program1} alt="" />
      </div>

      <div className='executive'>
        <img src={program2} alt="" />
      </div>

      <div className='executive'>
        <img src={program3} alt="" />
      </div>

      <div className='executive'>
        <img src={test2} alt="" />
      </div>

      <div className='executive'>
        <img src={test3} alt="" />
      </div>

      <div className='executive'>
        <img src={test4} alt="" />
      </div>
    </div>
  )
}

export default Executives