// src/components/Navbar.jsx
import { Link } from 'react-router-dom'; 
import React, { useState, useEffect } from "react";
import { Link as ScrollLink } from "react-scroll";
import { Link as RouterLink } from "react-router-dom";
import { VscMenu, VscChromeClose } from "react-icons/vsc";

const NAV_ITEMS = ["Home", "About", "Services", "Contact"];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`
        fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? "bg-white/80 backdrop-blur-md shadow py-2" : "bg-green-600/90 py-4"}
      `}
    >
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center cursor-pointer">
          <img src="/logo.png
          " alt="Logo" className="w-12 h-12 rounded-full mr-2" />
          <h1 className={`${scrolled ? "text-green-700" : "text-white"} text-2xl font-bold`}>
            Child<span className="text-yellow-300">Connect</span>
          </h1>
        </div>


        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {NAV_ITEMS.map((item) => (
            <ScrollLink
              key={item}
              to={item}
              smooth={true}
              duration={500}
              offset={-70}
              spy={true}
              activeClass="text-yellow-300"
              className={`
                cursor-pointer text-lg font-medium transition-colors
                ${scrolled ? "text-green-700" : "text-white"}
                hover:text-yellow-300
              `}
            >
              {item}
            </ScrollLink>
          ))}

          {/* Get Started */}
        <RouterLink to="/get-started">
  <button
    className="bg-yellow-300 text-green-800 px-5 py-2 rounded-full font-semibold hover:bg-yellow-400 transition"
  >
    Get Started
  </button>
</RouterLink>

        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <VscChromeClose className={scrolled ? "text-green-700" : "text-white"} /> 
                    : <VscMenu className={scrolled ? "text-green-700" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Full‑Screen Menu */}
      <div
        className={`
          md:hidden fixed inset-0 bg-green-700/90 backdrop-blur-sm flex flex-col items-center justify-center space-y-8
          transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {NAV_ITEMS.map((item) => (
          <ScrollLink
            key={item}
            to={item}
            smooth={true}
            duration={500}
            offset={-70}
            spy={true}
            activeClass="text-yellow-300"
            onClick={() => setMenuOpen(false)}
            className="text-3xl text-white hover:text-yellow-300 transition"
          >
            {item}
          </ScrollLink>
        ))}

        <RouterLink to="/get-started" onClick={() => setMenuOpen(false)}>
  <button className="bg-yellow-300 text-green-800 px-6 py-2 rounded-full font-semibold hover:bg-yellow-400 transition">
    Get Started
  </button>
</RouterLink>

      </div>
    </nav>
  );
}
