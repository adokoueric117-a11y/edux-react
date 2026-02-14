import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Goumin() {
  const navigate = useNavigate(); // ← hook pour navigation

  const goToGoumino = () => {
    navigate('/Goumino'); 
  };
   const goCouple = () => {
    navigate('/Couple'); 
  };
     const goCelib = () => {
    navigate('/Celib'); 
  };
  

  return (
    <div className='flex gap-8 pt-7 mx-14 md:justify-center md:items-center'>
      <button className='bg-pink-600 rounded-md px-2 py-1 hover:scale-105 font-bold text-white transition-all duration-300' onClick={goCouple}>
        Couple
      </button>

      <button className='bg-pink-600 rounded-md px-2 py-1 hover:scale-105 font-bold text-white transition-all duration-300' onClick={goCelib}>
        Célibat
      </button>

      <button
        onClick={goToGoumino} // ← ici on utilise le hook
        className='bg-pink-600 rounded-md px-2 py-1 hover:scale-105 font-bold text-white transition-all duration-300'
      >
        Goumino
      </button>
    </div>
  );
}
