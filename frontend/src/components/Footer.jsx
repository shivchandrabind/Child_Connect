

import React from "react";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";
import { FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="relative w-full bg-gradient-to-tr from-green-700 via-yellow-500 to-green-900 text-white">
      
      {/* Signup Section */}
      <div className="flex flex-wrap justify-center items-center gap-6 py-8">
        {[
          { text: "Student Sign Up", link: "/student/signup" },
          
          { text: "Parent Sign Up", link: "/parent/signup" },
        ].map(({ text, link }, idx) => (
          <button
            key={idx}
            onClick={() => navigate(link)}
            className="bg-white text-green-800 px-6 py-2 rounded-full font-semibold shadow-md hover:bg-yellow-300 hover:text-green-900 hover:scale-105 transition-all duration-300"
          >
            {text}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-8 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-12 md:gap-0">

        {/* Branding */}
        <div className="flex flex-col gap-3">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Child<span className="text-yellow-300">Connect</span>
          </h1>
          <p className="text-sm text-gray-200 max-w-xs">
            Fun, interactive, and safe learning platform for children to explore, create, and grow.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-4">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-pink-300 transition-all">
              <FaInstagram size={22} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-300 transition-all">
              <FaLinkedin size={22} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-all">
              <FaTwitter size={22} />
            </a>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-col gap-3 text-lg font-semibold">
          {["Home", "About", "Programs", "Contact"].map((section, idx) => (
            <Link
              key={idx}
              to={section}
              smooth={true}
              duration={500}
              offset={-70}
              className="cursor-pointer hover:text-yellow-300 transition-all"
            >
              {section}
            </Link>
          ))}
        </div>

        {/* Partner Logos */}
        <div className="flex gap-6">
          {[].map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Partner ${idx + 1}`}
              className="h-12 grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300"
            />
          ))}
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-yellow-400/40 mt-8">
        <p className="text-center text-xs text-gray-300 py-4">
          © 2025 LearnSphere — Made with ❤️ to inspire young minds
        </p>
      </div>

      {/* Fancy Colorful Animated Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg className="w-full h-24" viewBox="0 0 1440 320" xmlns="">
          <path
            fill="url(#gradient)"
            fillOpacity="1"
            d="M0,64L30,58.7C60,53,120,43,180,48C240,53,300,75,360,106.7C420,139,480,181,540,176C600,171,660,117,720,117.3C780,117,840,171,900,176C960,181,1020,139,1080,122.7C1140,107,1200,117,1260,117.3C1320,117,1380,107,1410,101.3L1440,96L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"
          />
          <defs>
            <linearGradient id="gradient" gradientTransform="rotate(90)">
              <stop offset="5%" stopColor="#34d399" />
              <stop offset="95%" stopColor="#facc15" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </footer>
  );
};

export default Footer;
