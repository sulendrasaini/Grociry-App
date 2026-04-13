import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa6'
import Button from '../button/Button'

const Cards = (props) => {
  return (
    <div>
        {/* {Card Icon} */}
        <div>
            <span> <FaHeart/></span>
            <button><FaPlus/></button>
        </div>

       {/* {Card Image} */}
        <div className='w-[200px] h-[200px]'>
            <img src={props.image}></img>
        </div>
        
        {/* {Card Content} */}
        <div>
            <h3>{props.title}</h3>
            <p>{props.price}</p>
            <Button content={"Shop Now"}/>
        </div>
    </div>
  )
}

export default Cards;