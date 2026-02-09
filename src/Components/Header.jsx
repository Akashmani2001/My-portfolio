import React, { useState } from 'react'
import { Bars3Icon } from '@heroicons/react/24/solid'

function Header() {

      const [toggeleMenu , settoggeleMenu ] = useState(false)

  return (
    <header className='flex justify-between px-5 py-2 bg_primary'>
       <a className='font-bold text-black'  href='#'>Akash's Portfolio</a> 

 <nav className='hidden md:block'>
        <ul className='flex text-white '>
        <li><a href='/' className='hover:text-black'>Home</a></li>
        <li><a href='#about' className='hover:text-black' >About</a></li>
        <li><a href='#project' className='hover:text-black'>Project</a></li>
        <li><a href='#resume' className='hover:text-black'>Resume</a></li>
        <li><a href='#contact'className='hover:text-black'>Contact</a></li>
       </ul>
 </nav>

 { toggeleMenu && <nav className='block md:hidden '>
        <ul onClick={()=>settoggeleMenu(!toggeleMenu)} className='flex flex-col justify-center  text-white Mobile_nav'>
        <li><a href='/'>Home</a></li>
        <li><a href='#about'>About</a></li>
        <li><a href='#project'>Project</a></li>
        <li><a href='#resume'>Resume</a></li>
        <li><a href='#contact'>Contact</a></li>
       </ul>
 </nav>}

 <button onClick={()=>settoggeleMenu(!toggeleMenu)} className='block md:hidden lg:hidden'><Bars3Icon className='text-white h-5'/></button>
    </header>
  )
}

export default Header