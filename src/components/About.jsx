import React from 'react'
import img from "../assets/img/about.jpg"
import Button from '../layouts/Button'

const About = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center lg:px-32 px-5 bg-backgroundColor">
        <h1 className="font-semibold text-center text-5xl lg:mt-14 mt-24 mb-10">About Us</h1>
        <div className="flex flex-col lg:flex-row items-center gap-5">
            <div className="w-full lg:w-2/4">
                <img className="rounded-lg" src={img} alt="img" />
            </div>
            <div className="w-full lg:w-2/4 p-10 space-y-3">
                <h2 className="font-semibold text-3xl">What Makes Our Coffee Special?</h2>
                <p className="text-lg">
                    Syliza Cafe is a great place to enjoy exceptional coffee blends.
                    We offer an excellent variety of coffees to choose from, sourced from the finest beans around the world.
                </p>
                <p className="text-lg">
                    Our coffee is served with care and a warm smile, ensuring a delightful experience with every sip.
                </p>
                <Button title="Learn More" />
            </div>

        </div>
    </div>
  )
}

export default About