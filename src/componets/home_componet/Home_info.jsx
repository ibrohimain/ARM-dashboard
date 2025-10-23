import React from 'react'
import { FaAtom, FaCertificate } from 'react-icons/fa'
import { PiStudentBold } from 'react-icons/pi'
import { TbWorld } from 'react-icons/tb'
import { motion } from 'framer-motion'

const Home_info = () => {
  const infoItems = [
    {
      icon: <PiStudentBold className='text-[rgb(125,25,25)] text-[45px]' />,
      title: "Ta'limni baholash",
      desc: 'Taʼlim sifatini zamonaviy usullar asosida nazorat qilish va rivojlantirish.'
    },
    {
      icon: <TbWorld className='text-[rgb(125,25,25)] text-[45px]' />,
      title: 'Global hamkorlik',
      desc: 'Xalqaro hamkorlik va ilmiy loyihalar orqali yangi imkoniyatlar yaratish.'
    },
    {
      icon: <FaAtom className='text-[rgb(125,25,25)] text-[45px]' />,
      title: 'Innovatsion ilm-fan',
      desc: 'Ilmiy tadqiqotlar, innovatsiyalar va texnologik yangiliklarga e’tibor.'
    },
    {
      icon: <FaCertificate className='text-[rgb(125,25,25)] text-[45px]' />,
      title: 'Sertifikatlash',
      desc: 'Talabalar bilimini xalqaro standartlar asosida tasdiqlovchi tizim.'
    }
  ]

  return (
    <div className="overflow-hidden">
      {/* Info Section */}
      <div className='w-[85%] min-h-[300px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center mx-auto gap-8 py-10'>
        {infoItems.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className='bg-white shadow-md hover:shadow-xl rounded-2xl p-6 text-center flex flex-col items-center hover:-translate-y-2 transition-transform duration-300'
          >
            {item.icon}
            <h2 className='text-[22px] text-[#1b3b36] font-semibold mt-3'>{item.title}</h2>
            <p className='mt-3 text-gray-600 text-sm leading-relaxed'>{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* About Section */}
      <div className='w-full bg-[#f5f5f5] py-16'>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className='w-[85%] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center'
        >
          <div>
            <h2 className='text-[26px] text-[#1b3b36] font-semibold mb-4'>Biz haqimizda</h2>
            <h3 className='mb-[15px] text-[#1b3b36] font-medium text-[20px]'>O'QUV BINOSI VA ASOSIY QULAYLIKLAR</h3>
            <p className='text-[16px] text-gray-700 leading-relaxed'>
              Universitetimizda o‘quv binosi va asosiy qulayliklar talabalar uchun eng zamonaviy sharoitlarni taqdim etadi. Bizning maqsadimiz — har bir talabaga yuqori sifatli ta’lim va qulay muhitni ta’minlashdir. 
              Zamonaviy jihozlangan auditoriyalar, keng kutubxona, sport zallari va dam olish hududlari — bularning barchasi talabalarimiz uchun mavjud.
            </p>
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className='w-full h-[300px] rounded-[10px] overflow-hidden shadow-lg relative group'
          >
            <img
              src='https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80'
              alt='University Building'
              className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
            />
            <div className='absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center'>
              <p className='text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-500'>
                Zamonaviy taʼlim makoni
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Home_info