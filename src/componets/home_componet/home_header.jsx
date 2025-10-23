import React, { useEffect, useState } from "react";
import { FaFacebookF, FaInstagram, FaPhone, FaTelegram } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { HiOutlineMenu, HiX } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import Logo from "./logo.jpg";

const Home_header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openTab, setOpenTab] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".dropdown-container")) setOpenTab(null);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const navItems = [
    {
      id: "arm",
      label: "ARM bo'limlar",
      list: [
        {
          name: "Ilmiy-uslubiy va axborot-ma'lumot (davriy nashrlar) bo'lim",
          path: "/arm/ilmiyuslubiy",
        },
        {
          name: "Axborot-kutubxona resurslarni butlash, kataloglashtirish va tizimlashtirish bo‘limi",
          path: "/arm/katalog",
        },
        {
          name: "Axborot-kutubxona resurslar bilan xizmat ko‘rsatish bo‘limi",
          path: "/arm/xizmat",
        },
        {
          name: "Elektron axborot resurslar bo‘limi",
          path: "/arm/elektron",
        },
        {
          name: "Xorijiy axborot-kutubxona resurslar bilan ishlash bo‘limi",
          path: "/arm/xorijiy",
        },
      ],
    },
    {
      id: "yangiliklar",
      label: "Yangiliklar",
      list: [
        { name: "ARM yangiliklari", path: "/tuzilma/yangiliklar" },
        
      ],
    },
    {
      id: "talabalarga",
      label: "Talabalarga",
      list: [
        { name: "Kutubxona", path: "/talaba/kutubxona" },
        { name: "Sport zali", path: "/talaba/sport" },
        { name: "Yotoqxona", path: "/talaba/yotoqxona" },
        { name: "To‘garaklar", path: "/talaba/togarak" },
      ],
    },
    {
      id: "yonalishlar",
      label: "Yo'nalishlar",
      list: [
        { name: "Axborot texnologiyalari", path: "/yonalish/it" },
        { name: "Arxitektura", path: "/yonalish/arxitektura" },
        { name: "Qurilish", path: "/yonalish/qurilish" },
        { name: "Iqtisod", path: "/yonalish/iqtisod" },
      ],
    },
    {
      id: "qabul",
      label: "Qabul 2025",
      list: [
        { name: "Qabul sanalari", path: "/qabul/sanalar" },
        { name: "Online ariza", path: "/qabul/ariza" },
        { name: "Imtihon tizimi", path: "/qabul/imtihon" },
        { name: "Grant dasturlari", path: "/qabul/grant" },
      ],
    },
    {
      id: "aloqa",
      label: "Aloqa",
      list: [
        { name: "Biz bilan bog‘lanish", path: "/aloqa/boglanish" },
        { name: "Manzil", path: "/aloqa/manzil" },
        { name: "Telefon raqamlar", path: "/aloqa/telefon" },
        { name: "Email", path: "/aloqa/email" },
      ],
    },
  ];

  const toggleTab = (id) => {
    setOpenTab(openTab === id ? null : id);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md text-black"
          : "bg-transparent text-white"
      }`}
    >
      {/* Yuqori qator */}
      <div className="w-full h-[60px] bg-[#23415f] text-white hidden md:block">
        <nav className="w-[90%] h-full mx-auto flex items-center justify-between">
          <div className="flex gap-4 text-lg">
            {[FaFacebookF, FaInstagram, FaTelegram].map((Icon, i) => (
              <Icon
                key={i}
                className="cursor-pointer hover:text-yellow-400 transition"
                onClick={() => window.open("https://facebook.com", "_blank")}
              />
            ))}
          </div>
          <div className="flex gap-3 items-center text-sm">
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => window.open("mailto:info@gmail.com")}
            >
              <MdEmail /> info@gmail.com
            </div>
            <span>/</span>
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() => window.open("tel:+998880256869")}
            >
              <FaPhone /> +998 88 025 68 69
            </div>
            <span>/</span>
            <div
              className="flex items-center gap-1 cursor-pointer"
              onClick={() =>
                window.open("https://goo.gl/maps/xyz", "_blank")
              }
            >
              <IoLocationSharp /> Jizzax, Sharof Rashidov t., 200
            </div>
            <span>/</span>
            <div className="w-[100px] h-[35px] bg-white text-black flex items-center justify-center font-bold rounded">
              JizPi
            </div>
          </div>
        </nav>
      </div>

      {/* Asosiy navigatsiya */}
      <div className="w-full h-[90px] bg-white/90 backdrop-blur-md border-t border-gray-200">
        <nav className="w-[90%] h-full mx-auto flex items-center justify-between">
          {/* 🟢 Logo va matn - Home sahifasiga qaytish */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img
              src={Logo}
              alt="Logo"
              className="rounded-full w-[70px] h-[70px]"
            />
            <p className="font-bold text-[20px] md:text-[24px] text-gray-800">
              Axborot resurs markazi
            </p>
          </div>

          {/* Desktop menyu */}
          <div className="hidden lg:flex items-center gap-6 font-semibold text-gray-800 relative">
            {navItems.map((item) => (
              <div key={item.id} className="relative dropdown-container">
                <div
                  className={`cursor-pointer hover:text-blue-600 transition ${
                    openTab === item.id
                      ? "text-blue-600 underline underline-offset-4"
                      : ""
                  }`}
                  onClick={() => toggleTab(item.id)}
                >
                  {item.label}
                </div>

                {openTab === item.id && (
                  <div className="absolute top-[110%] left-0 bg-white shadow-lg rounded-xl p-4 w-[250px] flex flex-col gap-2 border border-gray-200 z-50">
                    {item.list.map((listItem, idx) => (
                      <div
                        key={idx}
                        className="hover:bg-blue-50 px-3 py-2 rounded-md cursor-pointer text-sm text-gray-700 hover:text-blue-700 transition"
                        onClick={() => {
                          navigate(listItem.path);
                          setOpenTab(null);
                        }}
                      >
                        {listItem.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="w-[150px] h-[45px] bg-[rgb(125,25,25)] hover:bg-red-800 transition text-white rounded-[8px] font-semibold">
              Ariza yuborish
            </button>
          </div>

          {/* Mobil menyu */}
          <div
            className="lg:hidden cursor-pointer text-3xl text-gray-800"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <HiX /> : <HiOutlineMenu />}
          </div>
        </nav>

        {menuOpen && (
          <div className="lg:hidden bg-white shadow-md flex flex-col items-center py-4 gap-4 text-gray-700 font-semibold animate-fadeIn">
            {navItems.map((item) => (
              <div key={item.id} className="dropdown-container">
                <div
                  className={`hover:text-blue-600 transition cursor-pointer ${
                    openTab === item.id ? "text-blue-600" : ""
                  }`}
                  onClick={() => toggleTab(item.id)}
                >
                  {item.label}
                </div>
                {openTab === item.id && (
                  <div className="bg-gray-50 border rounded-lg mt-2 w-[220px] mx-auto p-3 flex flex-col gap-2">
                    {item.list.map((listItem, idx) => (
                      <div
                        key={idx}
                        className="hover:text-blue-600 text-sm cursor-pointer transition"
                        onClick={() => {
                          navigate(listItem.path);
                          setOpenTab(null);
                          setMenuOpen(false);
                        }}
                      >
                        {listItem.name}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <button className="w-[140px] h-[45px] bg-[rgb(125,25,25)] hover:bg-red-800 transition text-white rounded-[8px]">
              Ariza yuborish
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Home_header;
