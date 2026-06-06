"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const BeforeFoo = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const BeforeLists = [
    { name: "Rebecca Williams", des: "One Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat, iste, architecto ullam tenetur quia nemo ratione tempora consectetur.", img: "/2.jpg", category: "Manager Kodesolution" },
    { name: "Robert Jonson", des: "One Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat, iste, architecto ullam tenetur quia nemo ratione tempora consectetur.", img: "/2 (1).jpg", category: "CEO Kodesolution" },
    { name: "Jessica Bela", des: "One Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat, iste, architecto ullam tenetur quia nemo ratione tempora consectetur.", img: "/2.jpg", category: "Employee Kodesolution" },
    { name: "Mark Wilson", des: "One Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat, iste, architecto ullam tenetur quia nemo ratione tempora consectetur.", img: "/2 (1).jpg", category: "Clinic Coordinator" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === BeforeLists.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [BeforeLists.length]);

  const getVisibleItems = () => {
    return [0, 1, 2].map((offset) => BeforeLists[(currentIndex + offset) % BeforeLists.length]);
  };

  return (
    <>
    <div className="py-16 bg-[#f4f4f4] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex gap-6">
          <AnimatePresence mode="popLayout">
            {getVisibleItems().map((item, idx) => (
              <motion.div
                key={`${currentIndex}-${idx}`}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="w-1/3 flex flex-col gap-6"
              >
                {/* Quote Box */}
                <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 relative">
                  <FaQuoteLeft className="text-gray-200 text-3xl mb-4" />
                  <p className="text-gray-600 text-sm italic leading-relaxed">{item.des}</p>
                </div>

                {/* Profile Info */}
                <div className="flex items-center gap-4 px-2">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  <div>
                    <h2 className="font-bold text-gray-900 text-md">{item.name}</h2>
                    <p className="text-gray-500 text-xs italic">{item.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>

  
    
    </>
    
  );
};

export default BeforeFoo;