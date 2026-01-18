import React from 'react'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import FeaturedProductSection from '../components/FeaturedProductSection'
import SkillSection from '../components/SkillSection'
import TestimonialSestion from '../components/TestimonialSestion'
import SignupBox from '../components/SignupBox'
import Marquee from '../components/Marquee'

const Home = () => {
  return (
   <>
   <HeroSection/>
   <Marquee/>
   <AboutSection/>
   <FeaturedProductSection/>
   <SkillSection/>
   <TestimonialSestion/>
   <SignupBox/>
   </>
  )
}

export default Home