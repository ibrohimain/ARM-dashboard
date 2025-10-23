// Footer.jsx
// TailwindCSS + React footer inspired by Sarbon Universiteti
// Paste into src/components/Footer.jsx and use <Footer />

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#1f3b57] text-white py-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Logo & License */}
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <div className="bg-white rounded-sm w-8 h-8"></div>
            <h2 className="text-2xl font-semibold">Sarbon Universiteti</h2>
          </div>
          <div className="bg-white/90 w-32 h-40 mb-3 rounded-sm flex items-center justify-center text-gray-700 text-sm">
            Litsenziya rasmi
          </div>
          <p className="text-sm">Litsenziya: № 691300</p>
          <a href="https://license.gov.uz" className="text-sm underline text-gray-300 hover:text-white">
            license.gov.uz
          </a>
        </div>

        {/* About */}
        <div>
          <h3 className="text-lg font-semibold mb-2 border-b border-white/40 inline-block pb-1">
            BIZ HAQIMIZDA
          </h3>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li>Universitet haqida</li>
            <li>Struktura</li>
            <li>Yo'nalishlar</li>
            <li>Qabul 2025</li>
          </ul>
        </div>

        {/* Faculties */}
        <div>
          <h3 className="text-lg font-semibold mb-2 border-b border-white/40 inline-block pb-1">
            FAKULTETLAR
          </h3>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li>Umumta'lim fakulteti</li>
            <li>Sirtqi bo'lim</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-lg font-semibold mb-2 border-b border-white/40 inline-block pb-1">
            ALOQA
          </h3>
          <p className="text-gray-300 mt-3">
            Toshkent shahar, Olmazor tumani,<br />
            Paxta MFY, Sag'bon ko'chasi, 290-uy
          </p>
          <p className="mt-3 text-gray-300">+998 78 888 22 88</p>
          <p className="text-gray-300">info@sarbon.university</p>
        </div>
      </div>

      <div className="border-t border-white/20 mt-10 pt-4 text-center text-sm text-gray-300">
        © Sarbon University 2025 | Developed by Global softline group
      </div>
    </footer>
  );
}
