"use client";
import React from 'react';
// Social media icons
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaAmbulance, FaRegCommentDots, FaCreditCard } from 'react-icons/fa';
// UI icons
import { ChevronRight } from 'lucide-react';

const Footer = () => {
  const features = [
    { icon: <FaAmbulance size={40} />, title: "24 Hours Service", des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.", bg: "bg-[#f4514e]" },
    { icon: <FaRegCommentDots size={40} />, title: "Online Help", des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.", bg: "bg-[#6c4c6e]" },
    { icon: <FaCreditCard size={40} />, title: "Online Payment", des: "Lorem ipsum dolor sit amet, consectetur adipisicing elit.", bg: "bg-[#f4514e]" },
  ];

  return (
    <>
      {/* Feature Bar */}
      <div className="grid grid-cols-1 md:grid-cols-3 text-white mx-4">
        {features.map((f, i) => (
          <div key={i} className={`${f.bg} p-10 flex items-center gap-6`}>
            <div>{f.icon}</div>
            <div>
              <h3 className="text-xl font-bold mb-1">{f.title}</h3>
              <p className="text-sm opacity-90">{f.des}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Footer */}
      <footer className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <img src="/logo-wide-white.png" alt="Logo" className="h-10" />
           <p className="text-slate-300 leading-relaxed">
  203, Envato Labs, <br />
  Behind Alis Street, <br />
  Melbourne, Australia. <br />
  Immersion along the information <br />
  close the loop on focusing.
</p>
            <ul className="flex gap-4 text-orange-500">
              <li className="hover:text-white cursor-pointer"><FaFacebookF size={20} /></li>
              <li className="hover:text-white cursor-pointer"><FaTwitter size={20} /></li>
              <li className="hover:text-white cursor-pointer"><FaInstagram size={20} /></li>
              <li className="hover:text-white cursor-pointer"><FaYoutube size={20} /></li>
            </ul>
          </div>

          {/* Column 2: Latest News */}
          <div className="space-y-6">
            <h1 className="text-xl font-bold border-b-2 border-orange-500 inline-block">Latest News</h1>
            {[
              { title: "Sustainable Construction", img: "/square1.jpg" },
              { title: "Industrial Coatings", img: "/square2.jpg" },
              { title: "Storefront Installations", img: "/square3.jpg" }
            ].map((news, i) => (
              <div key={i} className="flex gap-4 items-center">
                <img src={news.img} alt="news" className="w-16 h-16 object-cover rounded-full" />
                <div>
                  <h2 className="font-semibold text-sm hover:text-orange-500 cursor-pointer">{news.title}</h2>
                  <span className="text-xs text-slate-400">April 15, 2021</span>
                </div>
              </div>
            ))}
          </div>

          {/* Column 3: Links */}
          <div className="space-y-6">
            <h1 className="text-xl font-bold border-b-2 border-orange-500 inline-block">Links</h1>
            <div className="flex gap-8">
              <ul className="space-y-2 text-slate-300">
                {['Insurance', 'Get A Quote', 'Industries', 'Help'].map(item => (
                  <li key={item} className="flex items-center gap-1 hover:text-orange-500 cursor-pointer">
                    <ChevronRight size={16} className="text-orange-500" /> {item}
                  </li>
                ))}
              </ul>
              <ul className="space-y-2 text-slate-300">
                {['Latest Post', 'Contact', 'About', 'Privacy'].map(item => (
                  <li key={item} className="flex items-center gap-1 hover:text-orange-500 cursor-pointer">
                    <ChevronRight size={16} className="text-orange-500" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 4: Opening Hours */}
          <div className="space-y-4">
            <h1 className="text-xl font-bold border-b-2 border-orange-500 inline-block">Opening Hours</h1>
            <div className="space-y-2 text-slate-300 text-sm">
              <p>Friday - Saturday : 10.00 am - 6.00 pm</p>
              <p>Monday - Thursday : 8.00 am - 9.00 pm</p>
              <p className="text-orange-500 font-bold">Sunday : Closed</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;