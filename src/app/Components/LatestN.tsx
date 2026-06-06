"use client";
import React from 'react';
import { FaCalendarAlt, FaComments, FaArrowRight, FaLink } from 'react-icons/fa';

const LatestN = () => {
  const LatestLists = [
    { img: "/cpi.jpg", title: "Capitalize on low hanging fruit to identify a ballpark test", des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestias eius illum libero dolor nobis....", date: "Jul 20, 2021", comments: "214 Comments" },
    { img: "/cpi2.jpg", title: "Capitalize on low hanging fruit to identify a ballpark test", des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestias eius illum libero dolor nobis....", date: "Jul 20, 2021", comments: "214 Comments" },
    { img: "/cpi3.jpg", title: "Capitalize on low hanging fruit to identify a ballpark test", des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Molestias eius illum libero dolor nobis....", date: "Jul 20, 2021", comments: "214 Comments" }
  ];

  return (
    <div className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-orange-600">Latest</span> News
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Explore Our Completed Services! Consectetur adipiscing elitt elit tellus, 
            luctus pulvinar dapibus leoconsectetur luctus nec.
          </p>
        </div>

        {/* Grid adjusted with gap-8 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LatestLists.map((item, index) => (
            // Flex col ensures the card fills the height
            <div key={index} className="flex flex-col bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300">
              
              {/* Increased height to h-80 for a taller look */}
              <div className="relative group overflow-hidden h-80">
                <img src={item.img} alt={item.title} className="w-full h-full object-cover" />
                
                <div className="absolute top-4 right-4 bg-orange-600 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer shadow-md">
                  <FaLink size={18} />
                </div>
              </div>

              {/* Increased padding to p-8 for more "length" and breathing room */}
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex gap-4 text-sm text-gray-400 mb-4">
                  <span className="flex items-center gap-1"><FaCalendarAlt className="text-orange-600" /> {item.date}</span>
                  <span className="flex items-center gap-1"><FaComments className="text-orange-600" /> {item.comments}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 leading-tight">{item.title}</h3>
                <p className="text-gray-600 text-sm mb-8 flex-grow">{item.des}</p>
                <button className="flex items-center gap-2 text-orange-600 font-semibold hover:underline mt-auto">
                  View Details <FaArrowRight size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestN;