import React from 'react'
import grocery from '../../assets/grocery.png'
import Button from '../button/Button'

const Hero = () => {
  return (
     <section >
     <div className=' min-h-screen max-w-[1200px] mx-auto px-10 flex md:flex-row flex-col items-center gap-x-3 md:pt-30 pt-35'>
         {/* Hero Content */}
         <div className='flex-1'>
             <span className='bg-orange-100 text-orange-500 rounded-full text-lg px-5 py-2 '>Export Best Quality...</span>
            <h1 className='md:text-6xl/20  text-5xl/14 font-bold mt-4'>
                Tasty Organic <span className="text-orange-500 bg-gradient-to-b from-orange-600 to-orange-400 bg-clip-text text-transparent" >Fruits</span> & <span className='text-orange-500 bg-gradient-to-b from-orange-600 to-orange-400 bg-clip-text text-transparent'>Veggies</span> <br /> In Your City
            </h1>
            <p className='text-zinc-600 md:text-lg text-md max-w-[450px] mt-5 mb-10'>
                Bred for a content of beneficial substances. Our Products are all fresh and health.
            </p>
            <Button content="Shop Now"/>
         </div>

         {/* {Hero Image} */}
         <div className='flex-1 '>
            <img src={grocery} alt='Hero image'></img>
         </div>
     </div>

     </section>
  )
}

export default Hero