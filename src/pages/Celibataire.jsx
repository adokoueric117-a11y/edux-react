import React, { useState } from 'react';

export default function Celibataire() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      const trimmed = name.trim();
      if (trimmed) {
        setSubmittedName(trimmed);
        setName(''); // vide l'input
      }
    }
  };

  const handleReset = () => {
    setName('');
    setSubmittedName('');
  };

  return (
    <div className="text-center mt-40 p-6">
      <h1 className="text-3xl font-bold mb-6">Pour les célibataires 💖</h1>

      {!submittedName && (
        <input
          type="text"
          placeholder="Entrez votre prénom..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyPress={handleKeyPress}
          className="border-2 border-pink-500 rounded-lg px-4 py-2 w-80 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      )}

      {submittedName && (
        <div className="mt-6 p-6 bg-pink-100 rounded-lg border border-pink-300 shadow-lg max-w-xl mx-auto text-left">
          <p className="text-lg mb-2">Cher {submittedName},</p>
          <p className="text-lg mb-2">
            Même si tu es célibataire en cette Saint-Valentin, sache que ton cœur mérite de l'amour, de la joie et des moments magiques. 💖
          </p>
          <p className="text-lg mb-2">
            Profite de cette journée pour t’aimer toi-même, te chouchouter et créer de merveilleux souvenirs, même seul(e). Chaque expérience est un pas vers un futur rempli d’amour et de bonheur.
          </p>
          <p className="text-lg mb-2">
            Rappelle-toi que le vrai amour commence par soi-même et que cette période est parfaite pour cultiver la confiance, l’optimisme et la joie dans ta vie.
          </p>
          <p className="text-lg font-semibold mt-4">
            Joyeuse Saint-Valentin à toi, {submittedName} ! 💖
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
