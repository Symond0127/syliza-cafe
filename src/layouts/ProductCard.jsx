import React from 'react'
import { BsStarFill, BsStarHalf } from 'react-icons/bs'
import Button from './Button'

const ProductCard = (props) => {
  return (
    <div className="w-full lg:w-1/4 h-auto bg-menuColor p-5 rounded-xl mt-5 shadow-2xl">
        <img className="rounded-xl transition duration-500 hover:scale-110 hover:drop-shadow-lg" src={props.img} alt="img" />
        <div className="flex flex-col items-center mt-5 gap-3">
            <h3 className="font-semibold text-xl text-amber-600"> {props.title} </h3> 
            <div className="flex">{props.stars}{props.stars2}{props.stars3}
                                  {props.stars4}{props.stars5}           
            </div>
            <h3> {props.price} </h3> 
            <Button title="ADD TO CART" />
        </div>
    </div>
  )
}

export default ProductCard