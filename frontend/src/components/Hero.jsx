
import React, { useState } from "react";
import { Link } from "react-scroll";
import { HiChevronDown } from "react-icons/hi";
import RoleModal from "./RoleModal";

const particles = [
  { emoji: "📖", x: "15%", y: "25%", delay: "0s", size: "text-5xl" },  // Story book
  { emoji: "🖍️", x: "75%", y: "35%", delay: "2s", size: "text-4xl" },  // Crayons
  { emoji: "🧩", x: "45%", y: "70%", delay: "4s", size: "text-6xl" },  // Puzzle
  { emoji: "🧮", x: "85%", y: "80%", delay: "6s", size: "text-5xl" },  // Math abacus
  { emoji: "🌈", x: "25%", y: "60%", delay: "8s", size: "text-4xl" },  // Creativity
];

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openRoleModal = () => {
    setIsModalOpen(true);
  };

  const closeRoleModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section
      name="Home"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center text-center"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center transform-gpu transition-transform duration-500 hover:scale-105"
        style={{ backgroundImage: "url('/WhatsApp Image 2025-12-15 at 15.48.21_4585455b.jpg')" }}
      />

      {/* Floating Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          className={`absolute ${p.size} animate-float`}
          style={{
            left: p.x,
            top: p.y,
            animationDelay: p.delay,
          }}
        >
          {p.emoji}
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 px-4 max-w-2xl">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
          Together, We <span className="text-yellow-300">Make Learning Fun</span>
        </h1>
        <p className="text-white text-lg md:text-xl mb-8">
          Explore interactive lessons, fun puzzles, and creative activities designed to help children learn and grow every day.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <button
            onClick={openRoleModal}
            className="bg-yellow-300 text-green-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition duration-300"
          >
            Select Role
          </button>

          <Link to="about" smooth={true} duration={500}>
            <button className="border-2 border-yellow-300 text-yellow-300 font-bold px-8 py-3 rounded-full hover:bg-yellow-300 hover:text-green-900 transition">
              Learn More
            </button>
          </Link>
        </div>
      </div>

      {/* Role Modal */}
      {isModalOpen && <RoleModal onClose={closeRoleModal} />}

      {/* Scroll Down Icon */}
      <Link
        to="about"
        smooth={true}
        duration={500}
        className="absolute bottom-10 text-white text-4xl animate-bounce-slow cursor-pointer"
      >
        <HiChevronDown />
      </Link>
    </section>
  );
};

export default Hero;
