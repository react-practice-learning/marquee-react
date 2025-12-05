// marquee.jsx
import React from 'react'
import '../components/marquee.css'
import Marquee from 'react-fast-marquee';
import adobe from '../assets/adobe.jpeg';
import facebook from '../assets/facebook.jpeg'
import microsoft from '../assets/microsoft.jpeg'
import wallmart from '../assets/wallmart.jpeg'

const MarqueeComponent = () => {
  return (
    <div className="app">
        <h1 className="title">Our Clients</h1>
        <Marquee direction='right' speed={105} delay={5}>
            <div className="clientsImgs">
            <img src={facebook} alt="" className="clientImg" />
            <img src={microsoft} alt="" className="clientImg" />
            <img src={microsoft} alt="" className="clientImg" />
            <img src={adobe} alt="" className="clientImg" />
            <img src={facebook} alt="" className="clientImg" />
            <img src={microsoft} alt="" className="clientImg" />
            <img src={wallmart} alt="" className="clientImg" />
        </div>
        </Marquee>
    </div>
  )
}

export default MarqueeComponent