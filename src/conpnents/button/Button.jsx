import React from 'react'

const Button = ({content}) => {
  return (
    
        <button className='bg-gradient-to-b from-orange-400 to-orange-600 text-white px-8 py-3 rounded-bl-2xl rounded-se-2xl md:text-lg text-md hover:scale-105 hover:to-orange-700 transition-all duration-300 cursor-pointer'>
           {content}
        </button>
   
  )
}

export default Button