import React from 'react'

const AboutSection = () => {
  return (
   <div className='w-full flex justify-center items-center px-5 md:py-20 py-10'>
    <div className='max-w-320 w-full flex flex-col justify-start border-2 md:gap-5 gap-3 md:p-10 p-5'>
      <h1 className='md:text-5xl  text-3xl font-medium'>Introduction: </h1>
      <p className='md:text-xl text-md  max-w-310 text-black/60  '>
        With 8 years of experience in WordPress and Shopify development, I specialize in creating sleek, functional, and user-friendly websites that help businesses grow online. From e-commerce platforms to dynamic business websites, I turn concepts into impactful digital solutions.
      </p>
      <button className='border-2 w-50 px-4 py-2 bg-green-400 cursor-pointer font-medium text-xl hover:bg-white transition-all'>Learn More</button>
      </div>

   </div>
  )
}

export default AboutSection