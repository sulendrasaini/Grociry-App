import React from 'react'
import Navbar from '../navbar/Navbar'
import Hero from '../hero/Hero'
import Category from '../category/Category'
import Products from '../products/Products'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <Category/>
        <Products/>
        
    </div>
  )
}

export default Home