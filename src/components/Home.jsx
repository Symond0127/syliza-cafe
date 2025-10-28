import React from 'react'
import Button from '../layouts/Button'
import img from '../assets/img/coffee.png'
import img2 from '../assets/img/coffee.png'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center lg:flex-row 
                    lg:justify-between items-center lg:px-32 px-5 gap-10 
                    bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E]">
        <div className="w-full lg:w-2/4 space-y-4 mt-14 lg:mt-0">
            <h1 className="font-bold text-6xl text-center lg:text-start leading-tight mt-20">Make your day great with our <span className = "text-amber-900">Coffee!</span></h1>
            <p className="text-xl">Experience the rich and bold flavors of our exquisite coffee blends, 
               crafted to awaken your senses and start your day right.</p>

            <div className="flex felx-row gap-6">
                <Button title = "ADD TO CART" />
                <Button title = "MORE MENU" />
            </div>
        </div>

        <div className="relative">
            <img src={img} alt="img" className="mx-auto spin" />
        </div>
    </div>
  )
}

export default Home