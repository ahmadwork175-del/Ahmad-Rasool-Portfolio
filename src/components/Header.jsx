import React from 'react'
import { Link} from 'react-router-dom'

const Header = () => {
  return (
    <header className='w-full py-2 px-5 border-b-2 sticky top-0 z-20  bg-white'>
        <div className='flex justify-between items-center'>
        <Link to='/' className=' text-2xl font-bold '>
            AhmadRasool 
        </Link>
        <div className='flex gap-5 font-medium text-black '>
        <Link to='/'>Home</Link>
         <Link to='/about'>About</Link>
          <Link to='/contact'> Contact</Link>

        </div>
        </div>
    </header>
  )
}

export default Header