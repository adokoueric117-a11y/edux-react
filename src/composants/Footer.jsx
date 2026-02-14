import React from 'react'

export default function Footer() {
  return (
    <div>
        <footer class="bg-pink-500 text-gray-300 mt-20">
  <div class="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">

    <div>
      <h2 class="text-2xl font-bold text-black">Heart <span className='text-white'>Recovery</span></h2>
      <p class="mt-3 text-sm">
        Avec nous la saint-valentin C'est universelle.
      </p>
    </div>

    <div>
      <h3 class="text-lg font-semibold text-white mb-3">Liens utiles</h3>
      <ul class="space-y-2">
        <li><a href="#" class="hover:text-white">Accueil</a></li>
        <li><a href="#" class="hover:text-white">Services</a></li>
        <li><a href="#" class="hover:text-white">Contact</a></li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-semibold text-white mb-3">Suivez-nous</h3>
      <div class="flex gap-4 text-xl">
        <a href="#" class="hover:text-white">🌐</a>
        <a href="#" class="hover:text-white">🐦</a>
        <a href="#" class="hover:text-white">📘</a>
      </div>
    </div>

  </div>

  <div class="border-t border-gray-700 text-center py-4 text-sm">
    © 2026 Heart Recovery. Tous droits réservés.
  </div>
</footer>

    </div>
  )
}
