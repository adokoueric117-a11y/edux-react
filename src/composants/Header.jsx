import React from 'react'
import Logo from'./assets/logo.png'
export default function Header() {
  return (
    <div className='w-full bg-white fixed shadow-lg flex'>
       {/*Mon titre et logo*/}
        <img src={Logo} alt="" className='w-20 h-20'/>
        <h1 className='font-bold text-2xl pt-6 px-2'>Valentine<span className='text-red-600'>'s time</span></h1>
           <ul className='flex-col mt-20 gap-10 '>
            {/*Mo menu*/}
            <li><a href="">Accueil</a></li>
            <li><a href="">Services</a></li>
            <li><a href="">Listes des Gouminos</a></li>
            <li><a href="">Espoir</a></li>
        </ul>
        {/*Mon menu burger*/}
          <input type="checkbox" id="menu-toggle" class="hidden peer"/>
      <label for="menu-toggle" class="flex flex-col cursor-pointer gap-1 md:hidden mt-9 left-0">
        <span class="w-6 h-0.5 bg-black transition"></span>
        <span class="w-6 h-0.5 bg-black transition"></span>
        <span class="w-6 h-0.5 bg-black transition"></span>
      </label>
     
    </div>
  )
}
