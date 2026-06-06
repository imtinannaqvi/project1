"use client";
import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaYoutube } from 'react-icons/fa';

// ── DATA ──
const homeColumns = [
  {
    heading: "Split Slider", badge: "New",
    items: ["Slider Split Home Layout1", "Slider Split Home Layout2"]
  },
  {
    heading: "Fullpage Slider", badge: "New",
    items: ["Slider Fullpage Home Layout"]
  },
  {
    heading: "PagePiling Slider", badge: "New",
    items: ["Slider PagePiling Home Layout"]
  },
  {
    heading: "Magazine Layouts", badge: null,
    items: ["Magazine Home Layout"]
  },
  {
    heading: "Vertical Nav", badge: null,
    items: ["Vertical Nav Home Layout"]
  },
];

const homeColumns2 = [
  {
    heading: "Personal Home", badge: "New",
    items: ["Personal Home Layout1", "Personal Home Layout2", "Personal Home Layout3", "Personal Home Layout4"]
  },
  {
    heading: "Portfolio Layouts", badge: "New",
    items: ["Portfolio Presentation Layout1", "Portfolio Presentation Layout2", "Portfolio Presentation Layout3", "Portfolio Presentation Layout4", "Portfolio Presentation Layout5"]
  },
];

const homeColumns3 = [
  {
    heading: "Parallax Layouts", badge: "New",
    items: ["Parallax Home Layout1", "Parallax Home Layout2"]
  },
  {
    heading: "Home Variations", badge: "New",
    items: ["Home Bg Static Layout", "Home Image Parallax Layout", "Home Owl Animated Slider", "Home Owl Animated Slider Fullscreen", "Home HTML5 Video Layout", "Home Maximage Slider Layout", "Home Youtube Video Bg Layout"]
  },
];

const homeColumns4 = [
  {
    heading: "Home Variations", badge: "New",
    items: ["Home Appointment Layout1", "Home Appointment Layout2", "Home Appointment Layout3", "Home Appointment Layout4", "Home Appointment Layout5", "Home Appointment Layout6", "Home Appointment Layout7", "Home Swiper Slider Layout1", "Home Swiper Slider Layout2", "Home Swiper Slider Layout3"]
  },
];

const featuresItems = ["Shortcode Elements", "Typography", "Icon Fonts", "Google Maps", "Team Members", "Testimonials", "Pricing Tables", "Portfolio Items"];
const featuresSubItems: Record<string, string[]> = {
  "Shortcode Elements": ["Buttons", "Alerts", "Badges", "Cards", "Tabs", "Modals"],
  "Typography": ["Headings", "Paragraphs", "Lists", "Blockquotes"],
  "Icon Fonts": ["Font Awesome", "Material Icons", "Custom Icons"],
  "Google Maps": ["Basic Map", "Styled Map", "Multiple Markers"],
  "Team Members": ["Grid Layout", "Slider Layout", "Card Layout"],
  "Testimonials": ["Classic Style", "Modern Style", "Minimal Style"],
  "Pricing Tables": ["Basic", "Standard", "Premium", "Enterprise"],
  "Portfolio Items": ["2 Column", "3 Column", "4 Column", "Masonry"],
};

const pagesItems = ["About Us", "Our Doctors", "Services", "Contact Us", "Contact Us 2", "404 Page", "Coming Soon"];
const newsItems = ["Blog Classic", "Blog Grid", "Blog Left Image", "Blog Single", "Blog No Sidebar"];
const shopItems = ["Shop Grid", "Shop List", "Product Single", "Cart", "Checkout", "My Account"];
const shortcodesItems = ["Buttons", "Icons", "Typography", "Grid System", "Forms", "Tables", "Alerts", "Modals"];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const openDropdown = (name: string) => setActiveDropdown(name);
  const closeDropdown = () => { setActiveDropdown(null); setHoveredFeature(null); };

  return (
    <>
      {/* ── TOP BAR ── */}
      <div className="bg-orange-500 text-white text-sm py-3 px-6 flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-4 md:gap-6">
          <span className="flex items-center gap-2"><FaPhone size={12}/> Tel: +440-98-5298</span>
          <span className="hidden md:block text-orange-300">|</span>
          <span className="flex items-center gap-2"><FaEnvelope size={12}/> info@example.com</span>
          <span className="hidden md:block text-orange-300">|</span>
          <span className="flex items-center gap-2"><FaMapMarkerAlt size={12}/> 121 King Street, Melbourne</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-white">
            <FaFacebookF size={14} className="cursor-pointer hover:text-orange-200 transition"/>
            <FaTwitter size={14} className="cursor-pointer hover:text-orange-200 transition"/>
            <FaYoutube size={14} className="cursor-pointer hover:text-orange-200 transition"/>
          </div>
          <button className="bg-gray-700 hover:bg-gray-600 text-white font-semibold px-5 py-2 transition text-sm">
            Make an Appointment
          </button>
        </div>
      </div>

      {/* ── MAIN NAV ── */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Logo */}
<img src="/logo-wide-white.png" alt="Medinova" className="h-12 bg-gray-800 p-2 rounded" />
          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-1">

            {/* HOME — mega dropdown */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('home')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 bg-gray-700 text-white px-5 py-2 font-semibold hover:bg-gray-600 transition rounded-sm">
                Home <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'home' && (
                <div className="fixed left-0 right-0 top-[130px] bg-white shadow-2xl border-t-2 border-orange-500 z-50 p-8">
                  <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                    {/* Col 1 */}
                    <div>
                      {homeColumns.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    {/* Col 2 */}
                    <div>
                      {homeColumns2.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    {/* Col 3 */}
                    <div>
                      {homeColumns3.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    {/* Col 4 */}
                    <div>
                      {homeColumns4.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* HOT — same mega layout as Home */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('hot')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 bg-orange-500 text-white px-5 py-2 font-semibold hover:bg-orange-600 transition rounded-sm">
                Hot <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'hot' && (
                <div className="fixed left-0 right-0 top-[130px] bg-white shadow-2xl border-t-2 border-orange-500 z-50 p-8">
                  <div className="max-w-7xl mx-auto grid grid-cols-4 gap-8">
                    <div>
                      {homeColumns.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div>
                      {homeColumns2.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div>
                      {homeColumns3.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                    <div>
                      {homeColumns4.map((col) => (
                        <div key={col.heading} className="mb-6">
                          <h4 className="font-bold text-gray-900 text-base flex items-center gap-2 mb-2">
                            {col.heading}
                            {col.badge && <span className="bg-orange-500 text-white text-xs px-2 py-0.5 rounded">{col.badge}</span>}
                          </h4>
                          {col.items.map(item => (
                            <p key={item} className="text-gray-500 text-sm py-1 hover:text-orange-500 cursor-pointer transition">{item}</p>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </li>

            {/* FEATURES — dropdown with nested sub-items on hover */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('features')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 text-gray-700 px-4 py-2 font-semibold hover:text-orange-500 transition">
                Features <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'features' && (
                <div className="absolute left-0 top-full bg-white shadow-2xl border-t-2 border-orange-500 z-50 flex">
                  {/* Left: main items */}
                  <ul className="w-56 py-2">
                    {featuresItems.map(item => (
                      <li
                        key={item}
                        className={`flex items-center justify-between px-5 py-3 text-sm cursor-pointer transition ${
                          hoveredFeature === item ? 'bg-orange-500 text-white' : 'text-gray-700 hover:bg-orange-50'
                        }`}
                        onMouseEnter={() => setHoveredFeature(item)}
                      >
                        {item}
                        <ChevronDown size={12} className="-rotate-90"/>
                      </li>
                    ))}
                  </ul>
                  {/* Right: sub-items */}
                  {hoveredFeature && (
                    <ul className="w-52 py-2 border-l border-gray-100 bg-white">
                      {featuresSubItems[hoveredFeature]?.map(sub => (
                        <li key={sub} className="px-5 py-3 text-sm text-gray-600 hover:text-orange-500 hover:bg-orange-50 cursor-pointer transition">
                          {sub}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </li>

            {/* PAGES */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('pages')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 text-gray-700 px-4 py-2 font-semibold hover:text-orange-500 transition">
                Pages <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'pages' && (
                <ul className="absolute left-0 top-full w-52 bg-white shadow-2xl border-t-2 border-orange-500 z-50 py-2">
                  {pagesItems.map(item => (
                    <li key={item} className="px-5 py-3 text-sm text-gray-700 hover:text-orange-500 hover:bg-orange-50 cursor-pointer transition">{item}</li>
                  ))}
                </ul>
              )}
            </li>

            {/* NEWS */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('news')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 text-gray-700 px-4 py-2 font-semibold hover:text-orange-500 transition">
                News <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'news' && (
                <ul className="absolute left-0 top-full w-48 bg-white shadow-2xl border-t-2 border-orange-500 z-50 py-2">
                  {newsItems.map(item => (
                    <li key={item} className="px-5 py-3 text-sm text-gray-700 hover:text-orange-500 hover:bg-orange-50 cursor-pointer transition">{item}</li>
                  ))}
                </ul>
              )}
            </li>

            {/* SHOP — no dropdown */}
            <li>
              <button className="flex items-center gap-1 text-gray-700 px-4 py-2 font-semibold hover:text-orange-500 transition">
                Shop <ChevronDown size={14}/>
              </button>
            </li>

            {/* SHORTCODES */}
            <li
              className="relative"
              onMouseEnter={() => openDropdown('shortcodes')}
              onMouseLeave={closeDropdown}
            >
              <button className="flex items-center gap-1 text-gray-700 px-4 py-2 font-semibold hover:text-orange-500 transition">
                ShortCodes <ChevronDown size={14}/>
              </button>
              {activeDropdown === 'shortcodes' && (
                <ul className="absolute right-0 top-full w-48 bg-white shadow-2xl border-t-2 border-orange-500 z-50 py-2">
                  {shortcodesItems.map(item => (
                    <li key={item} className="px-5 py-3 text-sm text-gray-700 hover:text-orange-500 hover:bg-orange-50 cursor-pointer transition">{item}</li>
                  ))}
                </ul>
              )}
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={26}/> : <Menu size={26}/>}
          </button>
        </div>

        {/* ── MOBILE MENU ── */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t px-6 pb-6">
            {['Home','Hot','Features','Pages','News','Shop','ShortCodes'].map(name => (
              <div key={name}>
                <div
                  className="flex items-center justify-between py-3 font-semibold text-gray-800 border-b border-gray-100 cursor-pointer hover:text-orange-500 transition"
                  onClick={() => setMobileExpanded(mobileExpanded === name ? null : name)}
                >
                  {name}
                  <ChevronDown size={16} className={`transition-transform ${mobileExpanded === name ? 'rotate-180' : ''}`}/>
                </div>
                {mobileExpanded === name && name === 'Pages' && (
                  <ul className="pl-4 border-l-2 border-orange-500 mt-1 mb-2">
                    {pagesItems.map(i => <li key={i} className="py-2 text-sm text-gray-600 hover:text-orange-500 cursor-pointer">{i}</li>)}
                  </ul>
                )}
                {mobileExpanded === name && name === 'News' && (
                  <ul className="pl-4 border-l-2 border-orange-500 mt-1 mb-2">
                    {newsItems.map(i => <li key={i} className="py-2 text-sm text-gray-600 hover:text-orange-500 cursor-pointer">{i}</li>)}
                  </ul>
                )}
                {mobileExpanded === name && name === 'Features' && (
                  <ul className="pl-4 border-l-2 border-orange-500 mt-1 mb-2">
                    {featuresItems.map(i => <li key={i} className="py-2 text-sm text-gray-600 hover:text-orange-500 cursor-pointer">{i}</li>)}
                  </ul>
                )}
                {mobileExpanded === name && name === 'ShortCodes' && (
                  <ul className="pl-4 border-l-2 border-orange-500 mt-1 mb-2">
                    {shortcodesItems.map(i => <li key={i} className="py-2 text-sm text-gray-600 hover:text-orange-500 cursor-pointer">{i}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;