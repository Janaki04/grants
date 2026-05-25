import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import HeroSection from './Hero'
import ProjectsBuilt from './ProjectsBuilt'
import WhatsNew from './WhatsNew'
import FAQSection from './faqData'
import ApplicationProcess from './ApplicationProcess'



function Home() {
  return (
    <div>
        <HeroSection/>
        <ProjectsBuilt/>
        <WhatsNew/>
        <FAQSection/>
        <ApplicationProcess/>
    </div>
  )
}

export default Home