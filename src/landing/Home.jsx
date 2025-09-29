import React from 'react'
import Client from './Client'
import Build from './Build'
import Hero from './Hero'
import Service from './Service'
// import Hero from './Hero'
// import Projects from './Projects'
// import Services from './Services'
// import Testimonial from './Testimonial'

const Home = () => {
  return (
    <div>
    

       <Hero />
        <Build />
       <Service />
     
      <Client />
    {/* <Services />
      <Projects />
      
      <Testimonial />   */}
    </div>
  )
}

export default Home