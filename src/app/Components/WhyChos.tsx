"use client";
import React, { useState } from 'react';
import { FaStethoscope, FaAmbulance, FaFlask, FaHeartbeat, FaPills, FaUserMd } from 'react-icons/fa';

const WhyChos = () => {
    const features = [
        { icon: <FaAmbulance />, title: "Emergency Care", des: "consectetur adipisicing elit." },
        { icon: <FaHeartbeat />, title: "Operation Theater", des: "consectetur adipisicing elit." },
        { icon: <FaStethoscope />, title: "Outdoor Checkup", des: "consectetur adipisicing elit." },
        { icon: <FaUserMd />, title: "Cancer Service", des: "consectetur adipisicing elit." },
        { icon: <FaFlask />, title: "Lab Test", des: "consectetur adipisicing elit." },
        { icon: <FaPills />, title: "Pharmacy", des: "consectetur adipisicing elit." },
    ];

    const faqs = [
        {
            q: "Where do I find my Office product key?",
            a: "You can find your Office product key in the confirmation email sent at the time of purchase, or on the card inside the product box."
        },
        {
            q: "I am having trouble, what else should I do?",
            a: "Please contact our support team via the contact form or call our helpline. Our team is available 24/7 to assist you with any issues."
        },
        {
            q: "I need more information about Theme.",
            a: "You can find detailed documentation on our website. Feel free to reach out to us if you need further assistance or a demo."
        },
    ];

    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column */}
                    <div>
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">
                            Why <span className="text-orange-600">Choose</span> US?
                        </h1>
                        <p className="text-gray-500 mb-10 leading-relaxed text-lg">
                            At our clinic, we believe in providing comprehensive care that goes beyond
                            simple treatments. Our dedicated team of professionals is committed to
                            ensuring that every patient receives personalized attention in a welcoming
                            and safe environment.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {features.map((item, i) => (
                                <div key={i} className="group flex gap-4 p-4 border border-gray-100 hover:shadow-lg transition">
                                    <div className="w-14 h-14 flex items-center justify-center bg-gray-100 text-orange-600 text-2xl transition-colors duration-300 hover:bg-orange-600 hover:text-white">
                                        {item.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg text-gray-900">{item.title}</h4>
                                        <p className="text-gray-500 text-sm">{item.des}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">
                        <img src="/cans.jpg" alt="Cancer Service" className="w-full h-80 object-cover rounded-sm" />

                        <div className="space-y-3">
                            {faqs.map((faq, i) => (
                                <div
                                    key={i}
                                    className={`border transition-all duration-300 ${
                                        openIndex === i ? 'border-orange-600' : 'border-gray-200'
                                    }`}
                                >
                                    {/* Question row */}
                                    <div
                                        className="p-4 flex justify-between items-center cursor-pointer"
                                        onClick={() => toggle(i)}
                                    >
                                        <span className="font-semibold text-gray-800">{faq.q}</span>
                                        <span className={`text-gray-400 transition-transform duration-300 ${
                                            openIndex === i ? 'rotate-180 text-orange-600' : ''
                                        }`}>
                                            ▼
                                        </span>
                                    </div>

                                    {/* Answer — slides open */}
                                    <div className={`overflow-hidden transition-all duration-300 ${
                                        openIndex === i ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                                    }`}>
                                        <p className="px-4 pb-4 text-gray-500 text-sm leading-relaxed border-t border-gray-100 pt-3">
                                            {faq.a}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default WhyChos;