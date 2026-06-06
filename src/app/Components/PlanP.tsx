"use client";
import React from 'react';
import { FaTooth, FaCheck } from 'react-icons/fa';

const PlanP = () => {
  const planLists = [
    { 
      title: "Dental Care", 
      des: "Hurry to grap your offer now", 
      price: "$ 129", 
      discount: "15% Discount", 
      option: "Get Offer",
      features: ["Standard Checkup", "Teeth Cleaning", "X-Ray Exam"]
    },
    { 
      title: "Dental Bridges", 
      des: "Hurry to grap your offer now", 
      price: "$ 159", 
      discount: "25% Discount", 
      option: "Get Offer",
      features: ["Full Consultation", "Bridge Fitting", "Follow-up Care"]
    },
    { 
      title: "Root Canel", 
      des: "Hurry to grap your offer now", 
      price: "$ 199", 
      discount: "35% Discount", 
      option: "Get Offer",
      features: ["Advanced Procedure", "Pain Management", "Full Recovery Plan"]
    }
  ];

  return (
    <div className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-black font-bold text-4xl mb-4">
            Our <span className="text-orange-600">Pricing</span> Plan
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Explore Our Completed Projects! Consectetur adipiscing elitt elit tellus, 
            luctus pulvinar dapibus leoconsectetur luctus nec.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {planLists.map((plan, index) => (
            // Added 'flex flex-col' and 'flex-grow' to ensure cards stretch
            <div key={index} className="bg-white p-12 border-t-4 border-white shadow-lg relative overflow-hidden text-center hover:border-orange-600 transition-all duration-300 flex flex-col">
              
              <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden">
                <div className="absolute top-4 -right-8 w-32 bg-orange-500 text-white text-xs font-bold text-center py-1 transform rotate-45">
                  LABEL
                </div>
              </div>

              <div className="flex justify-center mb-8">
                <div className="w-28 h-28 bg-gray-100 rounded-full flex items-center justify-center">
                  <FaTooth size={50} className="text-gray-400" />
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-2">{plan.title}</h2>
              <p className="text-gray-500 text-sm mb-6">{plan.des}</p>
              
              {/* Feature List (Added to increase length) */}
              <ul className="mb-10 space-y-3 text-gray-600 text-sm flex-grow">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-center justify-center gap-2">
                    <FaCheck className="text-orange-500" /> {f}
                  </li>
                ))}
              </ul>
              
              <div className="text-5xl font-bold text-gray-900 mb-2">
                <span className="text-2xl align-top text-gray-400">$</span>{plan.price.replace('$', '')}
              </div>
              
              <div className="text-orange-600 font-bold text-lg mb-8">{plan.discount}</div>
              
             <button className="bg-orange-600 text-white py-3 px-2 hover:bg-orange-700 transition duration-300 w-32 mt-auto self-center">
  {plan.option}
</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlanP;