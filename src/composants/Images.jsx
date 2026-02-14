import React from 'react'
import Couple from'../assets/couple.png'
import Celib from'../assets/seul.png'
import Bris from'../assets/coeur-brise.png'

export default function Images() {
  return (
    <div className='mt-30 flex gap-15 items-center justify-center'>
        <img src={Couple} alt="" className='w-12'/>
        <img src={Celib} alt="" className='w-12'/>
        <img src={Bris} alt="" className='w-12'/>

    </div>
  )
}
