import React from 'react'
import ProductCard from '../layouts/ProductCard'
import { BsStarFill, BsStarHalf } from 'react-icons/bs'
import img1 from "../assets/img/amaretto.png"
import img2 from "../assets/img/blueberry.png"
import img3 from "../assets/img/chocolate.png"

const Products = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor">
      <h1 className="font-semibold text-center text-4xl lg:mt-14 mt-24 mb-8">Our Products</h1>

        <div className="flex flex-wrap pb-8 gap-8 justify-center">
          <ProductCard img={img1} title="AMARETTO" price="P499" 
            stars ={<BsStarFill className="text-brightColor"/>} 
            stars2={<BsStarFill className="text-brightColor"/>}
            stars3={<BsStarFill className="text-brightColor"/>}
            stars4={<BsStarFill className="text-brightColor"/>}
            stars5={<BsStarHalf className="text-brightColor"/>}           
          />

          <ProductCard img={img2} title="BLUEBERRY CRUMBLE" price="P599"
            stars ={<BsStarFill className="text-brightColor"/>} 
            stars2={<BsStarFill className="text-brightColor"/>}
            stars3={<BsStarFill className="text-brightColor"/>}
            stars4={<BsStarFill className="text-brightColor"/>}
            stars5={<BsStarFill className="text-brightColor"/>}      
          />

          <ProductCard img={img3} title="CHOCOLATE DECADENCE" price="P599"
            stars ={<BsStarFill className="text-brightColor"/>} 
            stars2={<BsStarFill className="text-brightColor"/>}
            stars3={<BsStarFill className="text-brightColor"/>} 
            stars4={<BsStarFill className="text-brightColor"/>}
            stars5={<BsStarHalf className="text-brightColor"/>}         
          />
        </div>
    </div>

  )
}
 
export default Products