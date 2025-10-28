import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'

const MenuCard = (props) => {
  return (
    <div className="w-full lg:w-1/4 h-auto bg-menuColor p-5 rounded-xl mt-12 shadow-2xl">
          <div>
              <img className="rounded-xl transition duration-500 hover:scale-110 hover:drop-shadow-lg" src={props.img} alt="img" />
          </div>

      <div className="p-2 mt-5">
            <div className="flex flex-row justify-center">
                <h3 className="font-semibold text-2xl text-amber-600"> {props.title} </h3>                
            </div>
            <div className="flex flex-row justify-center">
                <h3 className="font-normal text-base text-center opacity-65"> {props.value}</h3>
            </div>

        <div className="flex flex-row justify-between mt-3">
            <div className="flex gap-2">
        </div>

        </div>
        </div>
    </div>

  )
}

export default MenuCard