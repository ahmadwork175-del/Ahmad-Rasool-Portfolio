import React from 'react'
import Background from '../assets/bg-1.jpg'
const HeroSection = () => {
  return (
   <div className='w-full flex justify-center  flex-col gap-10 items-center md:h-200 h-170  px-5 relative overflow-hidden '>
 

 <img className='w-full top-100 absolute' src={Background} ></img>
  <div className='flex justify-center z-10 items-center flex-col gap-10'>
 <h1 className='md:text-8xl text-4xl font-bold md:max-w-320 w-full text-center'>Crafting Digital Experiences That Inspire</h1>
 <p className='md:text-xl text-md max-w-310 text-black/60 text-center'>I’m Ahmad Rasool, a passionate web developer and designer with 8 years of experience in WordPress and Shopify. I specialize in creating websites that not only look amazing but also deliver seamless performance and user experience, helping businesses grow online.</p>
 </div>
 <div className='z-10'>
    <button className='border-2 px-4 py-2 bg-green-400 cursor-pointer font-medium text-xl hover:bg-white transition-all'> Get Started</button>
 </div>

  <div className="w-full h-50  absolute bottom-0 bg-green-400 blur-[300px] opacity-100  "></div>
   <div className="w-full h-50  absolute bottom-0 bg-green-400 blur-[100px] opacity-100  "></div>



 </div> 
 

 
  )
}

export default HeroSection