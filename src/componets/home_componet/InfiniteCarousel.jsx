import React from 'react'
import { motion } from 'framer-motion'
import { FaStar, FaRegHeart, FaPlay } from 'react-icons/fa'

// 2025-yil darajasidagi Infinite Carousel komponenti
// Yangi dizayn: 3D effekt, interaktiv hover, dinamik ranglar, homiylar, gradient fon va eng yuqori darajadagi UI/UX.

export default function InfiniteCarousel({
  items = [
    { id: 1, title: 'Google', desc: 'Global texnologiya yetakchisi', logo: 'https://www.google.com/favicon.ico' },
    { id: 2, title: 'Microsoft', desc: 'Sun’iy intellekt va innovatsiyalar', logo: 'https://www.microsoft.com/favicon.ico' },
    { id: 3, title: 'OpenAI', desc: 'Kelajakni o‘zgartiruvchi AI kompaniyasi', logo: 'https://openai.com/favicon.ico' },
    { id: 4, title: 'Amazon', desc: 'Bulutli texnologiyalar va xizmatlar', logo: 'https://www.amazon.com/favicon.ico' },
    { id: 5, title: 'Tesla', desc: 'Yangi avlod avtomobil va AI tizimlari', logo: 'https://www.tesla.com/favicon.ico' },
  ],
  speed = 18,
}) {
  const doubled = [...items, ...items]

  const css = `
    .carousel-container { overflow: hidden; perspective: 1200px; }
    .carousel-track { display: flex; gap: 2rem; align-items: center; }

    @keyframes carouselMove {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }

    .move-carousel { animation: carouselMove ${speed}s linear infinite; will-change: transform; }

    .carousel-container:hover .move-carousel { animation-play-state: paused; }
  `

  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-[#f9fafb] to-[#e3e8ee] dark:from-gray-900 dark:to-gray-800 overflow-hidden">
      <style>{css}</style>

      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[32px] md:text-[42px] font-bold text-gray-800 dark:text-white"
        >
          Bizning hamkorlarimiz
        </motion.h2>
        <p className="text-gray-500 dark:text-gray-400 text-sm md:text-base">
          Texnologiya va innovatsiyani birgalikda rivojlantiruvchi kompaniyalar
        </p>
      </div>

      <div className="carousel-container w-[90%] mx-auto">
        <div className="move-carousel carousel-track">
          {doubled.map((it, idx) => (
            <motion.div
              key={`${it.id}-${idx}`}
              whileHover={{ scale: 1.08, rotateY: 5 }}
              className="carousel-item min-w-[260px] h-[180px] bg-white dark:bg-gray-900/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 rounded-2xl shadow-lg flex flex-col justify-center items-center text-center p-4 transition-all duration-300 hover:shadow-2xl"
            >
              <img src={it.logo} alt={it.title} className="w-[40px] h-[40px] mb-3" />
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white">{it.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{it.desc}</p>

              <div className="flex gap-3 mt-4 text-[18px] text-gray-600 dark:text-gray-300">
                <FaRegHeart className="hover:text-red-500 cursor-pointer transition-all" />
                <FaStar className="hover:text-yellow-500 cursor-pointer transition-all" />
                <FaPlay className="hover:text-green-500 cursor-pointer transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Dekorativ nur effekti */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none animate-pulse"></div>

      {/* Pastki homiylar haqida qisqa izoh */}
      <div className="mt-12 text-center text-gray-500 dark:text-gray-400 text-sm">
        <p>© 2025 Innovatsion Hamkorlik Platformasi — Barcha huquqlar himoyalangan</p>
      </div>
    </section>
  )
}