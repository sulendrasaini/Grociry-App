import React, { useEffect, useState } from 'react'
import { FaSearch } from 'react-icons/fa';
import { GoHeartFill } from 'react-icons/go';
import { HiShoppingBag } from "react-icons/hi2";
import { TbMenu2, TbMenu3 } from "react-icons/tb";


const Navbar = () => {
 
  const [showMenu, setShowMenu] = useState(false)
  const [isScrolled, setIsSrcolled] = useState(false)

  const toggleMenu = () =>{
    setShowMenu(!showMenu)
  };
 
  useEffect(()=>{

    const handleScroll = () =>{
       
      setIsSrcolled(window.scrollY > 10)
    }
    
    window.addEventListener("scroll", handleScroll)
    return()=> window.removeEventListener("scroll", handleScroll);

  },[])

  return (
    <header className = {`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? "drop-shadow-[0_4px_25px_rgba(0,0,0,0.5)]" : ""} transition-all duration-500` }>
        <nav className='max-w-[1200px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center'>
        {/* Nav Logo */}
            <a href='#' className='text-3xl font-bold'> Gr<span className='text-orange-500 uppercase'>o</span>cify</a>
         
         {/* Desctop Menu */}
         <ul className='md:flex items-center gap-x-15 hidden'>
            <li><a href='#' className='font-semibold tracking-wider text-orange-500'>Home</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contect Us</a></li>
         </ul>
         {/* Nav Action */}
         <div className='flex items-center gap-x-5'>
            {/* Input Field */}
            <div className='md:flex items-center p-1 border-2 border-orange-500 rounded-full hidden'>
              <input type='search' name='text' id='text' placeholder='Search' className='b flex-1 h-[3vh] px-3 focus:outline-none flex items-center justify-center' ></input>

              <button className='bg-gradient-to-b from-orange-400 to-orange-600 text-white w-8 h-8 flex items-center justify-center rounded-full text-xl'><FaSearch /></button>
            </div>
            <a href='#' className='text-zinc-900 text-2xl'><GoHeartFill /></a> 
            <a href='#' className='text-zinc-900 text-2xl'><HiShoppingBag /></a>

            {/* Hamburger */}
            <a href='#' className='text-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>{showMenu ? <TbMenu3 />  : <TbMenu2 />}</a>
         </div>
          
        {/* Mobile Menu */}
          <ul className={`flex flex-col gap-y-10 bg-orange-500/20 backdrop-blur-xl shadow-xl rounded-4xl p-10 items-center gap-y-10 md:hidden absolute top-20 -left-full transform -translate-x-1/2 ${showMenu ? "left-1/2" : ""} transition-all duration-500`}>
            <li><a href='#' className='font-semibold tracking-wider text-orange-500 text-lg'>Home</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 text-lg'>About Us</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 text-lg'>Process</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 text-lg'>Contect Us</a></li>
            <li className='flex items-center p-1 border-2 border-orange-500 rounded-full md:hidden'>
              <input type='search' name='text' id='text' placeholder='Search' className='b flex-1 h-[3vh] px-3 focus:outline-none flex items-center justify-center' ></input>

              <button className='bg-gradient-to-b from-orange-400 to-orange-600 text-white w-8 h-8 flex items-center justify-center rounded-full text-xl'><FaSearch /></button>
            </li>

         </ul>

        </nav>
        

    </header>
  )
}

export default Navbar;