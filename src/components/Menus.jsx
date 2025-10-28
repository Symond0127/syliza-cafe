import React from 'react'
import Coffee1 from '../assets/img/black-coffee.png'
import Coffee2 from '../assets/img/hot-solo.png'
import Coffee3 from '../assets/img/cold-solo.png'

 const menuData = [
  {
    id: 1,
    image: Coffee1,
    title: "Black Coffee",
    subtitle: "black coffee description"
  },
  {
    id: 2,
    image: Coffee2,
    title: "Hot Coffee",
    subtitle: "hot coffee description"
  },
  {
    id: 3,
    image: Coffee3,
    title: "Cold Coffee",
    subtitle: "cold coffee description"
  },
]

const Menus = () => {
  return (
    <div className = "container max-w-fit my-16 space-y-1 bg-red-800">
        <div className = "text-center max-w-lg mx-auto space-y-2 bg-yellow-400">
            <h1 className = "text-3xl font-bold text-gray-800">
                Fresh and <span className = "text-amber-600">Tasty
                Coffee</span>    
            </h1> 
            <p className="text-sm opacity-50">
              Something about your coffee shop  
            </p> 
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-8 bg-amber-800">  
          {menuData.map((service) => (
            <div className="bg-lime-600">
              <img src={service.image}
              alt="" />
            </div>
          ))}
        </div>
    </div>
  )
}

export default Menus