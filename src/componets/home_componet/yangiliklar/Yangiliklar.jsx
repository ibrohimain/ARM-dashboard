import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X as XIcon } from "lucide-react";

// ==== Namunaviy yangiliklar (hozircha qo‘lda yoziladi) ====
const initialNews = [
  {
    id: 1,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 2,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 3,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 4,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 5,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 6,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 7,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 8,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 9,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 10,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 11,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 12,
    title: "Talabalar uchun yangi grant dasturi e’lon qilindi",
    date: "2025-10-22",
    category: "Grantlar",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80",
    desc:
      "Yangi xalqaro grant dasturi orqali talabalar Germaniya va Janubiy Koreyada o‘qish imkoniyatiga ega bo‘lishadi.",
    fullText:
      "Bu yangilikning to‘liq ma’lumoti. Grant dasturi orqali 100 nafar talaba xorijda o‘qish imkoniyatiga ega bo‘ladi.",
  },
  {
    id: 13,
    title: "Informatika fakultetida hackathon musobaqasi o‘tkazildi",
    date: "2025-10-19",
    category: "Tadbirlar",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    desc:
      "Hackathon musobaqasida 30 dan ortiq jamoa ishtirok etdi. G‘oliblar mukofot bilan taqdirlandi.",
    fullText:
      "Hackathon tafsilotlari: 3 kun davomida talabalar innovatsion g‘oyalar asosida amaliy dasturlar yaratdilar.",
  },
  {
    id: 14,
    title: "Elektron kutubxona yangi dizaynda ishga tushdi",
    date: "2025-10-15",
    category: "Texnologiya",
    image:
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    desc:
      "Elektron kutubxona endi mobil qurilmalarga to‘liq moslashgan bo‘lib, foydalanuvchilarga qulay interfeys taqdim etadi.",
    fullText:
      "Yangi platformada qidiruv tezlashdi, interfeys soddalashdi va foydalanuvchi profilingi qo‘shildi.",
  },
  // Shu joyga yangi yangiliklar qo‘sha olasan:
  // { id: 4, title: "...", date: "...", category: "...", image: "...", desc: "...", fullText: "..." },
];

// ==== Sahifa komponenti ====
const PAGE_SIZE = 9;

const Yangiliklar = () => {
  const [news, setNews] = useState(initialNews);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedNews, setSelectedNews] = useState(null);
  const [editedText, setEditedText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ==== MODAL uchun scrollni to‘xtatish ====
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [isModalOpen]);

  // ==== Karusel boshqaruvi ====
  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % Math.min(news.length, 5));
  const prevSlide = () =>
    setCurrentSlide((prev) =>
      prev === 0 ? Math.min(news.length, 5) - 1 : prev - 1
    );

  // ==== Modal boshqaruvi ====
  const openModal = (item) => {
    setSelectedNews(item);
    setEditedText(item.fullText || item.desc);
    setIsModalOpen(true);
  };
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedNews(null);
  };
  const saveModal = () => {
    setNews((prev) =>
      prev.map((n) =>
        n.id === selectedNews.id ? { ...n, fullText: editedText } : n
      )
    );
    closeModal();
  };

  const loadMore = () => {
    setVisibleCount((v) => v + PAGE_SIZE);
  };

  const visibleNews = news.slice(0, visibleCount);
  const carouselItems = news.slice(0, Math.min(5, news.length));

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pb-16 mt-[50px] w-[100%]">

      {/* ====== KARUSEL ====== */}
<div className="relative w-[90%] mx-auto pt-28 px-4">
  <motion.div
    key={carouselItems[currentSlide]?.id}
    initial={{ opacity: 0, scale: 0.96, x: 80 }}
    animate={{ opacity: 1, scale: 1, x: 0 }}
    exit={{ opacity: 0, scale: 0.96, x: -80 }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="rounded-2xl overflow-hidden shadow-2xl relative group"
  >
    <motion.img
      src={carouselItems[currentSlide]?.image}
      alt={carouselItems[currentSlide]?.title}
      className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
    />
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="absolute bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent text-white p-6"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-2xl font-semibold mb-3 drop-shadow-lg"
      >
        {carouselItems[currentSlide]?.title}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-sm max-w-2xl leading-relaxed text-gray-100"
      >
        {carouselItems[currentSlide]?.desc}
      </motion.p>
    </motion.div>
  </motion.div>

  {/* Tugmalar */}
  <button
    onClick={prevSlide}
    className="absolute top-1/2 -left-8 transform -translate-y-1/2 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
  >
    <ChevronLeft className="w-5 h-5" />
  </button>
  <button
    onClick={nextSlide}
    className="absolute top-1/2 -right-8 transform -translate-y-1/2 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
  >
    <ChevronRight className="w-5 h-5" />
  </button>

  {/* Slayd indikatorlari */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
    {carouselItems.map((_, idx) => (
      <motion.div
        key={idx}
        onClick={() => setCurrentSlide(idx)}
        className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
          idx === currentSlide ? "bg-blue-500 scale-125" : "bg-white/60"
        }`}
        whileHover={{ scale: 1.3 }}
      />
    ))}
  </div>
</div>


      {/* ====== YANGILIKLAR RO‘YXATI ====== */}
      <div className="px-4 mt-16 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-10 text-center">
          So‘nggi yangiliklar
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleNews.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden cursor-pointer transition"
              onClick={() => openModal(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <div className="text-sm text-gray-500 mb-2">{item.date}</div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 hover:text-blue-600 transition">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {item.desc}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal(item);
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium text-sm"
                >
                  Batafsil o‘qish →
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {news.length > visibleCount && (
          <div className="text-center mt-10">
            <button
              onClick={loadMore}
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-md"
            >
              Batafsil — yana {Math.min(PAGE_SIZE, news.length - visibleCount)} ta
            </button>
          </div>
        )}
      </div>

      {/* ====== MODAL (TAB BAR) ====== */}
      {isModalOpen && selectedNews && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-xl font-semibold text-gray-800">
                {selectedNews.title}
              </h2>
              <button
                onClick={closeModal}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <XIcon />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 max-h-[65vh] overflow-auto">
              <img
                src={selectedNews.image}
                alt={selectedNews.title}
                className="w-full h-56 object-cover rounded-md mb-4"
              />
              <textarea
                value={editedText}
                onChange={(e) => setEditedText(e.target.value)}
                rows={10}
                className="w-full border rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-4 border-t bg-gray-50">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300"
              >
                Bekor qilish
              </button>
              <button
                onClick={saveModal}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Saqlash
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Yangiliklar;
