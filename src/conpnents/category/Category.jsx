import React from 'react'
import Heading from '../heading/Heading'
import fruits_veggies from "../../assets/fruits-and-veggies.png"
import dairy_eggs from "../../assets/dairy-and-eggs.png"
import meat_seafood from "../../assets/meat-and-seafood.png"
import Button from "../button/Button"
import Values from '../values/Values'


const Category = () => {


 const renderCards = categorys.map((card)=>{
  return (
      //  {card}
      <div className='flex-1 basis-[300px]' key={card.id}>
        {/* {card_image} */}
        <div className=' w-full min-h-[30vh] relative -mb-10'>
          <img src={card.image} className='absolute bottom-0'></img>
        </div>

         {/* {card_content} */}
        <div className=' bg-zinc-100 pt-15 p-8 rounded-bl-xl rounded-br-xl'>
          <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
          <p className='text-zinc-600 mt-3 mb-9'>{card.destription}</p>
          <Button content={"See All"}/>
        </div>
        
      </div>
  )
 })

  return (
    <section>
        <div className='max-w-[1200px] mx-auto px-10 py-20  '>
           <Heading highlight={"Shop"} normaltext={"by Category"}/>
           {/* {category_Card} */}

          <div className='flex flex-wrap gap-10 md:mt-15 mt-2  '>
            {renderCards}
          </div>
        </div>
        <Values/>
          
    </section>
  )
}

export default Category;

const categorys = [
  {
    id: 1,
    title:"Fruits & Veggies",
    destription: "Fresh, organic produce sourced daily from local farms, Exlore a wide range of seasonal fruits and crisp vegetables",
    image: fruits_veggies,
  },
  {
    id: 2,
    title:"Dairy & Eggs",
    destription: "Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheese.",
    image: dairy_eggs,
  },
  {
    id: 3,
    title:"Meat & SeaFood",
    destription: "Hight-Quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more",
    image: meat_seafood ,
  }
]