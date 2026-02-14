import React from 'react'
import Main from'../assets/main.png'
import clique from'../assets/robinet.png'
import Diner from '../assets/diner.jpg'

export default function Corps() {
  return (
    <div className='mt-8 mx-6'>
        <p className='font-Georgia text-2xl flex justify-center items-center'>
            Fêter saint-Valentin 2026 avec
            Heart recorvery peut importe votre situation amoureuse !!!
        </p>
        <div className='flex items-center justify-center'>
            <img src={Diner} alt="" className='mt-5 rounded-xl md:w-100'/>
        </div>

        <div className='mt-10 flex items-center justify-center'>
            <p className='font-bold'>En couple/Brisé/Célib ? let us support you!</p>
        </div>
        <div className='flex items-center justify-center'>
            <img src={Main} alt="" className='w-15 '/>
        </div>
        <div className='flex items-center justify-center'>
            <p>Cliquez sur l'un des trois boutons en haut</p>
        </div>
        <div className='flex items-center justify-center'>
            <p>Selon votre situation</p>
        </div>
         <div className='flex items-center justify-center'>
                <img src={clique} alt="" className='w-20 mt-3 animate-heart'/>
            </div>

    </div>
  )
}
