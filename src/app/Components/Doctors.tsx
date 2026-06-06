"use client";
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';

const Doctors = () => {
  const [isPaused, setIsPaused] = useState(false);

  const DoctorList = [
    { img: "/jas.jpg", name: "Jason Jack", category: "Cardiologist", timings: "Mon-Fri 8.00-17.00" },
    { img: "/lad.jpg", name: "Maria Angel", category: "Dentist", timings: "Mon-Fri 8.00-17.00" },
    { img: "/Eli.jpg", name: "Eliz Thopper", category: "Cardiologist", timings: "Mon-Fri 8.00-17.00" },
    { img: "/jason.jpg", name: "Jason Thomas", category: "Neurologist", timings: "Mon-Fri 8.00-17.00" },
  ];

  return (
    <div className="py-20 bg-gray-50 overflow-hidden">
     <div className="text-center mb-16">
          <h1 className="text-black font-bold text-4xl mb-4">
            Our <span className="text-orange-600">Doctors</span> 
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore Our Completed Projects! Consectetur adipiscing elitt elit tellus, 
            luctus pulvinar dapibus leoconsectetur luctus nec.
          </p>
        </div>

      <div className="flex justify-center">
        <motion.div 
          className="flex gap-8"
          // We use 'animate' to control the movement
          animate={{ x: isPaused ? undefined : ["0%", "-50%"] }}
          transition={{ 
            duration: 15, 
            ease: "linear", 
            repeat: Infinity,
            repeatType: "loop"
          }}
        >
          {[...DoctorList, ...DoctorList].map((doc, index) => (
            <div 
              key={index} 
              // Set the hover state to pause the parent animation
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="bg-white shadow-lg w-72 space-y-4 p-4 border-b-4 border-orange-500 text-center flex-shrink-0 cursor-pointer"
            >
              <img src={doc.img} alt={doc.name} className="w-full h-64 object-cover mb-4" />
              <h3 className="text-xl font-bold">{doc.name}</h3>
              <p className="text-orange-600 text-sm mb-2">{doc.category}</p>
              <p className="text-gray-400 text-xs mb-4">{doc.timings}</p>
              <div className="flex justify-center gap-4 text-orange-600">
                <FaFacebookF size={14} className="hover:text-black" />
                <FaTwitter size={14} className="hover:text-black" />
                <FaInstagram size={14} className="hover:text-black" />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Doctors;