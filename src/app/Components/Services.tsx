import React from 'react';
import { FaTooth, FaAngleDoubleRight } from 'react-icons/fa';

const Services = () => {
    const ServicesList = [
        { img: '/dental.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Dental Implant", option: "Read more" },
        { img: '/denB.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Dental Bridges", option: "Read more" },
        { img: '/Root.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Root Canel", option: "Read more" },
        { img: '/DenS.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Dental Surgery", option: "Read more" },
        { img: '/cans.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Cancer Service", option: "Read more" },
        { img: '/DenF.jpg', des: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Rem autem voluptatem obcaecati!", title: "Dental Filling", option: "Read more" },
    ];

    return (
        <div className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-black font-bold text-4xl mb-4">
                        Our <span className="text-orange-600">Services</span>
                    </h1>
                    <p className="text-gray-500 max-w-xl mx-auto">
                        Explore Our Completed Projects! Consectetur adipiscing elitt elit tellus, 
                        luctus pulvinar dapibus leoconsectetur luctus nec.
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {ServicesList.map((service, index) => (
                        <div key={index} className="bg-white shadow-md relative group hover:shadow-xl transition-shadow duration-300">
                            {/* Image Container */}
                            <div className="h-64 overflow-hidden">
                                <img 
                                    src={service.img} 
                                    alt={service.title} 
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                />
                            </div>

                            {/* Overlapping Icon Box */}
                            <div className="relative">
                                <div className="absolute -top-10 left-8 bg-orange-500 text-white p-4 rounded-sm shadow-lg">
                                    <FaTooth size={30} />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="pt-16 pb-8 px-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h2>
                                <p className="text-gray-500 mb-6 text-sm leading-relaxed">
                                    {service.des}
                                </p>
                                <a href="#" className="text-gray-600 font-semibold flex items-center gap-2 hover:text-orange-600 transition-colors">
                                    <FaAngleDoubleRight /> {service.option}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;