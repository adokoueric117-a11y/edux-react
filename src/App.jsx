import React from 'react'
import{Routes, Route} from 'react-router-dom'
import { useState } from 'react';
import Navbar from './composants/Navbar';
import Acceuil from './pages/Acceuil';
import Goumino from './pages/Goumino';
import Couple from './pages/Couple';
import Celibataire from './pages/Celibataire';


export default function App() {
  return (
    <div>
      <Navbar />
       <Routes>
        <Route path='/' element={<Acceuil />} />
        <Route path='/Goumino' element={<Goumino />} />
        <Route path='/Couple' element={<Couple />} />
        <Route path='/Celib' element={<Celibataire />} />
      </Routes>

    </div>
    
  )
  
}
