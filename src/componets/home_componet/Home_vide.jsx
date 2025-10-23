import React from 'react'
import { motion } from 'framer-motion'
import Video from '../home_componet/home.MOV'

const Home_vide = () => {
  return (
    <section className='relative w-full h-[90vh] mt-[160px] overflow-hidden'>
      {/* Video fon */}
      <video
        src={Video}
        autoPlay
        loop
        muted
        playsInline
        className='absolute top-0 left-0 w-full h-full object-cover'
      />

      {/* Qoplama */}
      <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-black/30'></div>

      {/* Matn va animatsiya */}
      <div className='relative z-10 w-full h-full flex flex-col items-center justify-center text-center px-4'>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className='text-white text-[40px] md:text-[65px] font-bold leading-tight drop-shadow-[0_3px_10px_rgba(0,0,0,0.8)]'
        >
          Ilm va ma’rifat kutubxona ostonasidan boshlanadi
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className='mt-8 px-8 py-3 bg-[rgb(125,25,25)] hover:bg-red-900 text-white text-lg rounded-lg shadow-lg transition-all duration-300 hover:scale-105'
          onClick={() => alert('Kutubxona haqida batafsil maʼlumot tez orada!')}
        >
          Batafsil maʼlumot
        </motion.button>
      </div>

      {/* Pastki gradient effekt */}
      <div className='absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-t from-black/70 to-transparent'></div>
    </section>
  )
}

export default Home_vide