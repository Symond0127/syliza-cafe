import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'

const MenuCard = (props) => {
  return (
    <div className="w-full lg:w-1/4 h-auto bg-menuColor p-5 rounded-xl mt-12 shadow-2xl">
          <div>
              <img className="rounded-xl transition duration-500 hover:scale-110 hover:drop-shadow-lg" src={props.img} alt="img" />
          </div>

      <div className="p-2 mt-5">
            <div className="flex flex-row justify-between">
                <h3 className="font-semibold text-xl"> {props.title} </h3>
                <h3 className="font-semibold text-xl"> {props.value}</h3>
            </div>

        /*<div className="flex flex-row justify-between mt-3">
            <div className="flex gap-2">
                <button className="px-3 text-sm border-2 border-brightColor bg-backgroundColor
                                   hover:text-brightColor transition-all rounded-lg">HOT</button>
                <button className="px-3 text-sm border-2 border-brightColor bg-backgroundColor
                                   hover:text-brightColor transition-all rounded-lg">COLD</button>
            </div>

            <span className="flex items-center bg-backgroundColor px-3 py-2 rounded-full cursor-pointer">
                <FaShoppingCart size={20} />
            </span>*/

        </div>
        </div>
    </div>

  )
}

export default MenuCard