import React, { useContext } from 'react'
import rightArrow from '../assets/right-arrow.png'
import leftArrow from '../assets/left-arrow.png' 
import { Context } from '../contextapi/ContextApi'
 export const reviews = [
  {
    "name": "Sarah Khan",
    "image": "https://randomuser.me/api/portraits/women/45.jpg",
    "review": "Ahmad is an excellent developer. He delivered our website on time with a clean and professional design."
  },
  {
    "name": "James Wilson",
    "image": "https://randomuser.me/api/portraits/men/32.jpg",
    "review": "Working with Ahmad was a great experience. His attention to detail and communication were outstanding."
  },
  {
    "name": "Ayesha Malik",
    "image": "https://randomuser.me/api/portraits/women/68.jpg",
    "review": "Our e-commerce store looks amazing now. Ahmad truly understands modern web development."
  },
  {
    "name": "Michael Brown",
    "image": "https://randomuser.me/api/portraits/men/51.jpg",
    "review": "Professional, reliable, and highly skilled. I highly recommend Ahmad for any web project."
  },
  {
    "name": "Fatima Noor",
    "image": "https://randomuser.me/api/portraits/women/12.jpg",
    "review": "Ahmad transformed our idea into a fully functional and beautiful website. Very satisfied!"
  },
  {
    "name": "Daniel Smith",
    "image": "https://randomuser.me/api/portraits/men/76.jpg",
    "review": "The website performance and design exceeded our expectations. Great work!"
  },
  {
    "name": "Hassan Ali",
    "image": "https://randomuser.me/api/portraits/men/29.jpg",
    "review": "Ahmad is very cooperative and skilled. He delivered exactly what we needed."
  },
  {
    "name": "Emily Carter",
    "image": "https://randomuser.me/api/portraits/women/39.jpg",
    "review": "Clean code, modern design, and smooth user experience. Highly recommended developer."
  },
  {
    "name": "Usman Raza",
    "image": "https://randomuser.me/api/portraits/men/64.jpg",
    "review": "Amazing work! Ahmad understood our requirements perfectly and executed them flawlessly."
  },
  {
    "name": "Laura Martinez",
    "image": "https://randomuser.me/api/portraits/women/81.jpg",
    "review": "Very professional and creative developer. I would definitely work with him again."
  }
]


const TestimonialSestion = () => {
    const {sliderref,sliderItems, moveNext ,movePrev , index } = useContext(Context);
  return (
    <div className='w-full flex justify-center items-center bg-green-400 px-5 py-10 '>
       <div className='flex w-full flex-col max-w-320 '>
        <div className='flex justify-between items-end'>
            <div>
        <h1 className='md:text-5xl text-3xl font-medium'>Our Reviews</h1>
   
         </div>
         <div className='flex gap-2'>
                  <button onClick={()=> movePrev() } className='border-2 w-10 h-10 p-2 bg-white cursor-pointer font-medium text-xl transition-all'> 
                    <img className='w-10 h-auto' src={leftArrow} alt='left-arrow'/>
                  </button>
                  <button onClick={()=> moveNext() } className='border-2 w-10 h-10 p-2 bg-white cursor-pointer font-medium text-xl transition-all'>
                          <img className='w-10 h-auto' src={rightArrow} alt='right-arrow'/>
                  </button>
  
         </div>
         </div>
         <div ref={sliderref} className='flex gap-2 mt-5  overflow-x-scroll no-scrollbar'>
           { reviews.map ((items , index ) => (
             <div key={index} ref={sliderItems} className={`p-5  md:min-w-[400px] min-w-[100%]    border-2 gap-2 bg-white `} >
                <img className='w-15 h-15 object-cover' src={items.image} alt={items.name}/>
                     <h1 className="text-2xl font-medium "> {items.name}</h1>
                      <p className='text-xl  text-black/60 '>{items.review}</p>
             </div>
           )) }
         </div>

       </div>
    </div>
  )
}

export default TestimonialSestion