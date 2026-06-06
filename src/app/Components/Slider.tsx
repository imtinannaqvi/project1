"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTooth } from 'react-icons/fa';
import { ArrowRight } from 'lucide-react';

const Slider = () => {
  const slides = [
    {
      img: "/Qut.jpg",
      title: "Quality Dental Care",
      subTitle: "We provide the best dental services for you and your family.",
      alignment: "items-start justify-center text-left"
    },
    {
      img: "/bD.jpg",
      title: "Advanced Technology",
      subTitle: "Experience the latest in modern medical equipment.",
      alignment: "items-center justify-center text-center"
    },
    {
      img: "/dend.jpg",
      title: "Expert Doctors",
      subTitle: "Consult with our team of highly qualified specialists.",
      alignment: "items-end justify-center text-right"
    }
  ];

  const secData = [
    { img: '/Root.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem autem voluptatem obcaecati!", title: "Dental Implant" },
    { img: '/DenS.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem autem voluptatem obcaecati!", title: "Dental Bridges" },
    { img: '/cans.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem autem voluptatem obcaecati!", title: "Root Canal" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <>
      {/* ── SLIDER ── */}
      <div className="relative w-full h-[600px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className={`absolute inset-0 bg-cover bg-center flex flex-col ${slides[currentIndex].alignment} px-12`}
            style={{ backgroundImage: `url(${slides[currentIndex].img})` }}
          >
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 text-white flex flex-col max-w-4xl w-full">
              <motion.h1
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-5xl md:text-7xl font-bold mb-6"
              >
                {slides[currentIndex].title}
              </motion.h1>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl mb-8"
              >
                {slides[currentIndex].subTitle}
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-orange-600 hover:bg-orange-700 text-white py-3 px-8 text-lg font-bold transition duration-300 w-fit"
              >
                Read More
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── CARDS + SIDEBAR ── */}
      <div className="max-w-7xl mx-auto py-16 px-5">
        <h1 className="text-black font-bold text-3xl">
          Welcome To <span className="text-orange-600">Medinova</span> Dentist
        </h1>
        <p className="font-medium text-gray-500 mt-3 mb-12">
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
        </p>

        <div className="flex flex-col lg:flex-row gap-6">

          {/* Left: 3 service cards */}
          <div className="flex flex-col md:flex-row gap-6 flex-1">
            {secData.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-lg relative flex-1 flex flex-col overflow-hidden cursor-pointer"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Image container */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-in-out ${
                      hoveredCard === index ? 'scale-110' : 'scale-100'
                    }`}
                  />
                  {/* Dark overlay on hover */}
                  <div className={`absolute inset-0 bg-black transition-opacity duration-500 ${
                    hoveredCard === index ? 'opacity-30' : 'opacity-0'
                  }`}/>

                  {/* Hover overlay — full image takeover with text */}
                  <div className={`absolute inset-0 flex flex-col items-center justify-center gap-3 transition-all duration-500 ${
                    hoveredCard === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}>
                    <div className="bg-orange-600 p-4 rounded-full shadow-xl">
                      <FaTooth size={28} className="text-white" />
                    </div>
                    <span className="text-white font-bold text-lg drop-shadow-lg">{item.title}</span>
                  </div>
                </div>

                {/* Floating tooth icon — hides on hover */}
                <div className={`absolute top-40 left-6 bg-orange-600 p-4 text-white shadow-md z-10 transition-all duration-300 ${
                  hoveredCard === index ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
                }`}>
                  <FaTooth size={24} />
                </div>

                {/* Card body */}
                <div className={`pt-12 pb-6 px-6 flex flex-col flex-1 transition-all duration-300 ${
                  hoveredCard === index ? 'bg-orange-50' : 'bg-white'
                }`}>
                  <h2 className={`text-xl font-bold mb-3 transition-colors duration-300 ${
                    hoveredCard === index ? 'text-orange-600' : 'text-gray-900'
                  }`}>
                    {item.title}
                  </h2>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-1">{item.des}</p>
                  <button className={`flex items-center justify-center gap-2 font-semibold py-3 px-6 transition-all duration-300 w-full ${
                    hoveredCard === index
                      ? 'bg-orange-700 text-white gap-4'
                      : 'bg-orange-600 text-white'
                  }`}>
                    Read more
                    <ArrowRight size={16} className={`transition-transform duration-300 ${
                      hoveredCard === index ? 'translate-x-1' : ''
                    }`}/>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Opening Hours sidebar */}
          <div className="bg-orange-600 text-white w-full lg:w-72 shrink-0 p-8 flex flex-col gap-6">
            <div>
              <h2 className="text-xl font-bold text-center mb-6">Opening Hours</h2>
              <div className="flex justify-between items-center py-4 border-b border-orange-400">
                <span className="font-medium">Monday - Friday</span>
                <span className="font-semibold">9:00 - 17:00</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-orange-400">
                <span className="font-medium">Saturday</span>
                <span className="font-semibold">9:00 - 16:00</span>
              </div>
              <div className="flex justify-between items-center py-4">
                <span className="font-medium">Sunday</span>
                <span className="font-semibold">Closed</span>
              </div>
            </div>
            <div className="mt-2">
              <h2 className="text-xl font-bold text-center mb-4">Need Help?</h2>
              <p className="text-sm text-center leading-relaxed mb-6">
                Just make an appointment to get help from our experts.
              </p>
              <button className="w-full bg-white text-gray-800 font-bold py-4 px-4 hover:bg-gray-100 transition text-center">
                View Hospital Details
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default Slider;