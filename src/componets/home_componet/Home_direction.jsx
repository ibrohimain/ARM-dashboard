// HomeDirection.jsx (Pro Edition — Functional + Classic Design + Interactive UI)
// Built with React + TailwindCSS — by Umar & GPT-5

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Info, Linkedin, Mail, Phone } from 'lucide-react';
import RopiyevasM from '../home_componet/Ropiyeva Muborak.jpg';

const teamData = [
  {
    id: 1,
    image: RopiyevasM,
    position: "Elektron axborot resurslar bo'limi mudiri",
    name: "Abdullayev Ibrohim Nurullo o'g'li",
    role: 'WEB & MOBILE middle programmist',
    linkedin: 'https://linkedin.com/in/example',
    email: 'ibrohim@example.com',
    phone: '+998 90 123 45 67'
  },
  {
    id: 2,
    image: RopiyevasM,
    position: "Kutubxona bo'limi boshlig'i",
    name: "Ropiyeva Muborak Xayrulla qizi",
    role: 'Axborot resurslari mutaxassisi',
    linkedin: 'https://linkedin.com/in/example',
    email: 'muborak@example.com',
    phone: '+998 93 456 78 90'
  },
  {
    id: 3,
    image: RopiyevasM,
    position: "Ta'lim texnologiyalari bo'limi yetakchisi",
    name: "Aliyev Doston Bekzod o'g'li",
    role: 'UI/UX dizayner va front-end ishlab chiquvchi',
    linkedin: 'https://linkedin.com/in/example',
    email: 'doston@example.com',
    phone: '+998 97 987 65 43'
  }
];

export default function HomeDirection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="w-[90%] max-w-7xl mx-auto py-20">
      {/* Title Section */}
      <div className="text-center mb-14">
        <h2 className="text-4xl font-bold text-[#1b3b36] relative inline-block after:content-[''] after:absolute after:bottom-[-10px] after:left-1/2 after:-translate-x-1/2 after:w-24 after:h-[4px] after:bg-[#1b3b36]">
          Rahbariyat
        </h2>
        <p className="text-gray-600 mt-4 text-lg max-w-2xl mx-auto">
          Universitetning faoliyatini boshqarayotgan mutaxassislar bilan yaqindan tanishing.
        </p>
      </div>

      {/* Cards Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {teamData.map((person) => (
          <motion.div
            key={person.id}
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
            className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl cursor-pointer relative"
          >
            <div className="w-full h-72 overflow-hidden">
              <img
                src={person.image}
                alt={person.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>

            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-[#1b3b36] mb-1">
                {person.name}
              </h3>
              <p className="text-gray-700 text-sm mb-1">{person.position}</p>
              <span className="block text-gray-500 text-sm italic">{person.role}</span>

              <div className="flex justify-center gap-4 mt-5">
                <a href={person.linkedin} target="_blank" className="text-[#1b3b36] hover:text-[#2c6156] transition"><Linkedin size={20} /></a>
                <a href={`mailto:${person.email}`} className="text-[#1b3b36] hover:text-[#2c6156] transition"><Mail size={20} /></a>
                <a href={`tel:${person.phone}`} className="text-[#1b3b36] hover:text-[#2c6156] transition"><Phone size={20} /></a>
              </div>

              <button
                onClick={() => setSelected(person)}
                className="mt-6 px-6 py-2 bg-[#1b3b36] text-white rounded-full text-sm hover:bg-[#2c6156] transition-all duration-300 flex items-center gap-2 mx-auto"
              >
                <Info size={16} /> Batafsil
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Section */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-lg relative"
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-4 text-gray-500 hover:text-[#1b3b36] text-xl"
            >
              ✕
            </button>

            <img
              src={selected.image}
              alt={selected.name}
              className="w-40 h-40 object-cover rounded-full mx-auto mb-5 shadow-md"
            />

            <h3 className="text-2xl font-semibold text-center text-[#1b3b36]">{selected.name}</h3>
            <p className="text-center text-gray-700 mt-2">{selected.position}</p>
            <p className="text-center text-gray-500 text-sm italic">{selected.role}</p>

            <div className="flex justify-center gap-6 mt-6">
              <a href={selected.linkedin} target="_blank" className="text-[#1b3b36] hover:text-[#2c6156] transition"><Linkedin size={22} /></a>
              <a href={`mailto:${selected.email}`} className="text-[#1b3b36] hover:text-[#2c6156] transition"><Mail size={22} /></a>
              <a href={`tel:${selected.phone}`} className="text-[#1b3b36] hover:text-[#2c6156] transition"><Phone size={22} /></a>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}