import React, { useState } from 'react'
import Heading from '../heading/Heading'

import ProductList from "../productList/ProductList.js"
import Cards from '../Cards/Cards'



const Products = () => {

  const categories = ["All", "Fruits", "Vagetables", "Dairy", "SeaFood"]
  const [activeTab, setActiveTab] = useState("")

  const renderCard = ProductList.map((product)=>{
    return(
      <Cards image={product.image} title={product.title} price={product.price}/>
    )
  })
  return (
    <section>
        <div className='max-w-[1200px] px-10 mx-auto py-10'>
        <Heading highlight={"Our"} normaltext={"Products"}/>

        {/* {Tabs} */}
        <div className='flex gap-3 justify-center items-center mt-10'>
          {categories.map((category) =>{
            return(
              <button onClick={()=>setActiveTab(category)} className={`px-5 py-2 text-lg rounded-lg font-medium cursor-pointer  ${activeTab === category ? "bg-gradient-to-b from-orange-400 to-orange-500 text-white" : "bg-zinc-100 hover:bg-gradient-to-b from-orange-400 to-orange-500 hover:text-white"} `} key={category}>
                {category}
              </button>
            )
          })}
        </div>
         
         {/* {Products Listing} */}
         <div>
          {renderCard}
         </div>

        </div>
    </section>
  )
}

export default Products;

