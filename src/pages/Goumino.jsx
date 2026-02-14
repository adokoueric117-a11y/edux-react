import React, { useState } from 'react';

export default function Goumino() {
  const [name, setName] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  // Fonction appelée quand on appuie sur Entrée
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      setSubmittedName(name.trim());
      setName(''); // vide l'input après soumission
    }
  };

  return (
    <div className="text-center mt-40 p-6">
      <h1 className="text-2xl font-bold mb-4">Coeur brisé ? 💔</h1>
      
      {/* Input pour demander le nom */}
      <input
        type="text"
        placeholder="Entrez votre prénom..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        onKeyPress={handleKeyPress}
        className="border-2 border-pink-500 rounded-lg px-4 py-2 mb-4 focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      {/* Affichage du message si le nom a été soumis */}
      {submittedName && (
        <div className="mt-6 p-4 bg-pink-100 rounded-lg border border-pink-300">
           <p className="text-lg mb-2">
            Cher {submittedName},
          </p>
          <p className="text-lg mb-2">
            Même si ton cœur a été brisé récemment 💔, sache que chaque épreuve te rend plus fort(e) et plus résilient(e). 
          </p>
          <p className="text-lg mb-2">
            Aujourd’hui, à l’occasion de la Saint-Valentin, nous voulons te rappeler que tu mérites de l’amour, de la joie et des sourires, même si les circonstances ne sont pas parfaites.
          </p>
          <p className="text-lg mb-2">
            Prends ce moment pour toi, entoure-toi de petites attentions, de bons souvenirs et d’espoir pour l’avenir. ❤️
          </p>
          <p className="text-lg font-semibold mt-4">
            Nous te souhaitons une très joyeuse Saint-Valentin malgré tout, {submittedName}, et que ton cœur retrouve la paix et le bonheur !
          </p>
        </div>
      )}
    </div>
  );
}

