import React, { useState } from 'react';

export default function Couple() {
  const [yourName, setYourName] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      // Vérifie que les deux champs sont remplis
      if (yourName.trim() && partnerName.trim()) {
        setSubmitted(true);
      }
    }
  };

  const handleReset = () => {
    setYourName('');
    setPartnerName('');
    setSubmitted(false);
  };

  return (
    <div className="text-center mt-30 p-6">
      <h1 className="text-3xl font-bold mb-6">Vous êtes couples? ❤️ super!!!</h1>

      {!submitted && (
        <div className="flex flex-col items-center gap-4">
          <input
            type="text"
            placeholder="Votre prénom"
            value={yourName}
            onChange={(e) => setYourName(e.target.value)}
            onKeyPress={handleKeyPress}
            className="border-2 border-pink-500 rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <input
            type="text"
            placeholder="Prénom de votre partenaire"
            value={partnerName}
            onChange={(e) => setPartnerName(e.target.value)}
            onKeyPress={handleKeyPress}
            className="border-2 border-pink-500 rounded-lg px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-pink-400"
          />
          <p className="text-gray-500 text-sm">
            Appuyez sur Entrée lorsque les deux champs sont remplis
          </p>
        </div>
      )}

      {submitted && (
        <div className="mt-6 p-6 bg-pink-100 rounded-lg border border-pink-300 shadow-lg max-w-xl mx-auto text-left">
          <p className="text-lg mb-2">
            {yourName} et {partnerName}, votre amour est un vrai trésor ❤️.
          </p>
          <p className="text-lg mb-2">
            À l’occasion de cette Saint-Valentin, nous voulons vous rappeler à quel point il est précieux de partager des moments tendres et sincères ensemble.
          </p>
          <p className="text-lg mb-2">
            Que cette journée soit remplie de rires, de câlins et de souvenirs inoubliables. Prenez le temps de célébrer votre complicité et votre amour.
          </p>
          <p className="text-lg font-semibold mt-4">
            Joyeuse Saint-Valentin à vous deux, {yourName} et {partnerName} ! 💖
          </p>

          <button
            onClick={handleReset}
            className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-700"
          >
            Réessayer
          </button>
        </div>
      )}
    </div>
  );
}
