import React from 'react'
import { useState } from 'react'
import Logo from'../assets/logo.png'
import { NavLink } from 'react-router-dom';


export default function Navbar() {
      const [open, setOpen] = useState(false);

  return (
       
        <header className="fixed top-0 w-full bg-pink-500 shadow z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <img src={Logo} alt="" className='w-9 bg-white rounded-lg'/>
        {/* Logo à gauche */}
        <h1 className="text-xl font-bold absolute mx-20">Heart <span className='text-white'>Recovery</span></h1>

        {/* Burger à droite */}
        <button
          onClick={() => setOpen(!open)}
          className="flex flex-col right-0 gap-1 md:hidden cursor-pointer"
         >
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
          <span className="w-6 h-0.5 bg-black"></span>
        </button>

        {/* Menu desktop */}
        <nav className="hidden md:flex gap-6 md:justify-center md:items-center">
         <NavLink to="/" className={({ isActive }) => isActive ? "font-bold" : ""}>Accueil</NavLink>
         <NavLink to="/" className={({ isActive }) => isActive ? "font-bold" : ""}>Services</NavLink>
         <NavLink to="/" className={({ isActive }) => isActive ? "font-bold" : ""}>About us</NavLink>
        </nav>
      </div>

      {/* Menu mobile (slide depuis la droite) */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-white shadow-lg
        transform transition-transform duration-300
        ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <button
          onClick={() => setOpen(false)}
          className="right-4 top-4 text-xl cursor-pointer absolute"
        >
          ✕
        </button>

        <ul className="flex flex-col gap-6 mt-20 px-6">
          <li><a href="#">Accueil</a></li>
          <li><a href="#">Services</a></li>
          <li><a href="#">Contact</a></li>
    </ul>
    </div>
    </header>
  )
}
