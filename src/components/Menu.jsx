import React from 'react'
import MenuCard from "../layouts/MenuCard"
import img1 from "../assets/img/black-coffee.png"
import img2 from "../assets/img/hot-solo.png"
import img3 from "../assets/img/cold-solo.png"

const Menu = () => {
  return (
    <div className = "min-h-screen flex flex-col justify-center lg:px-32 px-5 bg-backgroundColor">
        <h1 className = "font-semibold text-center text-4xl mt-36 mb-8 text-gray-800">
            Fresh and <span className = "text-amber-600">Tasty Coffee</span> 
        </h1>
        <p className="text-lg opacity-70 text-center">
          Discover our most popular blends that are loved by coffee enthusiasts worldwide. 
        </p> 

        <div className="flex flex-wrap pb-8 gap-8 justify-center">
          <MenuCard img={img1} title="BLACK COFFEE" value="A brewed beverage prepared from roasted coffee beans." />
          <MenuCard img={img2} title="HOT COFFEE" value="Indulge in the perfect morning with a hot creamy coffee." />
          <MenuCard img={img3} title="COLD COFFEE" value="Taste a cold and chilled version of your favourite coffee."/>
        </div>
    </div>
  )
}

export default Menu