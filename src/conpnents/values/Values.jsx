import React from 'react'
import Heading from '../heading/Heading'
import { FaHeart, FaLeaf, FaSeedling } from 'react-icons/fa6';
import { FaShieldAlt } from 'react-icons/fa';
import basket_full from '../../assets/basket-full-vegetables.png'

const Values = () => {

const leftValues = values.slice(0,2).map((item)=>{
    return(
        <div className='flex gap-6 items-center md:flex-row-reverse' key={item.id}>

            <div className=''>
                <span className='flex items-center justify-center bg-gradient-to-b text-white from-orange-400 to-orange-600 w-10 h-10 text-2xl rounded-full' >{item.Icon}</span>
            </div>

            <div className='md:text-right '>
                <h3 className='text-zinc-800 text-3xl font-bold mb-3    '>{item.title}</h3>
                <p className='text-zinc-600 '>{item.para}</p>
            </div>
        </div>
    )
});  


const rightValues = values.slice(2).map((item)=>{
    return(
        <div className='flex gap-4 items-center flex' key={item.id}>

            <div className=''>  
                <span className='flex items-center justify-center bg-gradient-to-b text-white from-orange-400 to-orange-600 w-10 h-10 text-2xl rounded-full' >{item.Icon}</span>
            </div>

            <div className=''>
                <h3 className='text-zinc-800 text-3xl font-bold '>{item.title}</h3>
                <p className='text-zinc-600 mt-2'>{item.para}</p>
            </div>
        </div>
    )
});



  return (
     <section>
        <div className='max-w-[1200px] mx-auto px-10 py-20'>
            <Heading highlight={"Our"} normaltext={"Values"}/>

            <div className='flex md:flex-row flex-col gap-15 md:gap-5 mt-15 '>
                {/* {left values} */}
                <div className='md:min-h-100 gap-15 flex flex-col justify-between items-center'>
                    {leftValues}
                </div>

                <div className='md:flex w-1/2 hidden'>
                    <img src={basket_full} ></img>
                </div>
                 {/* {right value} */}
                <div className='md:min-h-100 gap-15 flex flex-col justify-between items-center'>
                    {rightValues}
                </div>
            </div>

        </div>
     </section>
  )
}

export default Values;


const values = [
    {
        id:"1",
        title: "Trust",
        para: "It is a long established fact that a reader will be distracted bt the readable.",
        Icon: <FaHeart />,
    },
    {
        id:"2",
        title: "Always Fresh",
        para: "It is a long established fact that a reader will be distracted bt the readable.",
        Icon: <FaLeaf />
    },
    {
        id:"3",
        title: "Food Safety",
        para: "It is a long established fact that a reader will be distracted bt the readable.",
        Icon: <FaShieldAlt />,

    },
    {
        id:"4",
        title: "100% Organic",
        para: "It is a long established fact that a reader will be distracted bt the readable.",
        Icon:   <FaSeedling/>,
    }
]