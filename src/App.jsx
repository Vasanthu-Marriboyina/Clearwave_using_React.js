import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Platform from './Components/Platform/Platform'
import Collaboration from './Components/Collaboration/Collaboration'
import Pricing from './Components/Pricing/Pricing'
import Ratings from './Components/Ratings/Ratings'
import Integration from './Components/Integrating/Integration'
import Footer from './Components/Footer/Footer'

const App = () => {
  return (
    // <div>App</div>
    <>
    <Navbar></Navbar>
    <Hero></Hero>
    <Platform></Platform>
    <Collaboration></Collaboration>
    <Pricing></Pricing>
    <Ratings></Ratings>
    <Integration></Integration>
    <Footer></Footer>
    
    </>
  )
}

export default App