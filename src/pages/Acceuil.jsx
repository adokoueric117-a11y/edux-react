import React from 'react'
import Navbar from '../composants/Navbar'
import Images from '../composants/images'
import Footer from '../composants/Footer'
import Corps from '../composants/Corps'
import Goumin from '../composants/Goumin'

export default function Acceuil() {
  return (
    <div>

      <Images/>
      <Goumin/>
      <Corps/>
      <Footer/>
    </div>
  )
}
