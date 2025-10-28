import React from 'react'
import { Link } from 'react-scroll'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <div className="bg-gradient-to-r from-[#FFDCAB] to-[#AB6B2E] text-black md:mt-0">
        <div className="flex flex-col md:flex-row justify-between p-8 md:px-32 px-5">
            <div className="w-full md:w-1/4">
                <h1 className="font-semibold text-xl pb-4">Syliza Cafe</h1>
                    <p className="text-sm">Welcome to our coffee haven! Explore our aromic brews, savor
                       artisanal flavors and discover the perfect roast to elevate your
                       daily ritual.
                    </p>
            </div>
            <div>
                <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Links</h1>
                <nav className="flex flex-col gap-2">
                    <Link to="home" className="hover:text-backgroundColor transition-all cursor-pointer">Home</Link>
                    <Link to="menu" className="hover:text-backgroundColor transition-all cursor-pointer">Menu</Link>
                    <Link to="about" className="hover:text-backgroundColor transition-all cursor-pointer">About Us</Link>
                    <Link to="products" className="hover:text-backgroundColor transition-all cursor-pointer">Products</Link>
                </nav>
            </div>
            <div>
                <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Menu</h1>
                <nav className="flex flex-col gap-2">
                    <Link to="menu" className="hover:text-backgroundColor transition-all cursor-pointer">Black</Link>
                    <Link to="menu" className="hover:text-backgroundColor transition-all cursor-pointer">Hot</Link>
                    <Link to="menu" className="hover:text-backgroundColor transition-all cursor-pointer">Cold</Link>
                </nav>
            </div>
            <div>
                <h1 className="font-medium text-xl pb-4 pt-5 md:pt-0">Contact Us</h1>
                <nav className="flex flex-col gap-2">
                    <a href="/" className="hover:text-backgroundColor transition-all cursor-pointer">symondnatano0904@gmail.com</a>
                    <a href="/" className="hover:text-backgroundColor transition-all cursor-pointer">+63 928 463 2407</a>
                    <div className="flex flex-row gap-1">
                        <a href="https://www.facebook.com/" target="_blank" className="hover:text-backgroundColor transition-all cursor-pointer"> {<FaFacebook size={23}/>}</a>

                        <a href="https://www.instagram.com/" target="_blank" className="hover:text-backgroundColor transition-all cursor-pointer">{<FaInstagram size={23}/>}</a>

                        <a href="https://x.com/" target="_blank" className="hover:text-backgroundColor transition-all cursor-pointer">
                        {<FaTwitter size={23}/>}</a>
                    </div>
                </nav>
            </div>
        </div>
        <div>
            <p className="text-center py-4">Copyright © 2025 by 
                <span className="text-amber-700"> Symond Nataño</span> | All Rights Reserved
            </p>
        </div>
    </div>
  )
}

export default Footer