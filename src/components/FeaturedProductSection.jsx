import React from 'react'
import cambie from '../assets/cambie.webp';

import peak from '../assets/peak.webp';
import waterBoy from '../assets/water-boy.webp';

import tonight from '../assets/tonoght.webp';
import andrea from '../assets/anfrea.webp';
import heroClothes from '../assets/heros-clothes.webp';
import { Link, useNavigate, useParams } from 'react-router-dom';
const projects = [
  { 
    title: "Cambie Website", 
    subheading: "E-commerce platform with modern UI", 
    image: cambie 
  },
  { 
    title: "Andera Mack Website", 
    subheading: "Portfolio showcase website", 
    image: andrea 
  },
  { 
    title: "Peac Candy Website", 
    subheading: "Candy store landing page", 
    image: peak 
  },
  { 
    title: "Water Boy Website", 
    subheading: "Brand website for Water Boy", 
    image: waterBoy 
  },
  { 
    title: "Heros Clothes Website", 
    subheading: "Clothing e-commerce website", 
    image: heroClothes 
  },
  { 
    title: "Tonight Website", 
    subheading: "Entertainment platform landing page", 
    image: tonight 
  }
];


const FeaturedProductSection = () => {
  const navigate = useNavigate()
 
  return (
    <div className='w-full flex justify-center items-center px-5 py-10 '>

        <div className='flex w-full max-w-320 justify-start flex-col md:gap-5 gap-2 '>
            <h1 className='md:text-5xl text-3xl font-medium'>Our Work</h1>
         <p className='md:text-xl text-md text-black/60 '>A glimpse at some of my favorite projects.</p>
         <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
            {projects.map((items, index) => (
            <div key={index} className='max-w-[600px] h-auto border-2 p-2'>
              <img
                src={items.image}
                alt={items.title}
                className='w-full h-70 object-cover '
              />
              <h1 className='text-lg font-medium mt-2 '>{items.title}</h1>
              <p className='text-xl  text-black/60 '>{items.subheading}</p>
                <button onClick={ () => navigate(`/projects/${items.title}`)} className='border-2 w-full mt-2 px-4 py-2 bg-green-400 cursor-pointer font-medium text-xl hover:bg-white transition-all'>Learn More</button>
            </div>
          ))}
          
         </div>

        </div>
    </div>
  )
}

export default FeaturedProductSection