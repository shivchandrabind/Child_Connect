

import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-scroll";

const particles = [
  { emoji: "📚", x: "15%", y: "25%", delay: "0s" },   // Books
  { emoji: "✏️", x: "75%", y: "35%", delay: "2s" },   // Pencil
  { emoji: "🎒", x: "35%", y: "75%", delay: "4s" },   // School bag
  { emoji: "🧠", x: "85%", y: "85%", delay: "6s" },   // Brain / learning
  { emoji: "🔢", x: "25%", y: "65%", delay: "8s" },   // Numbers
];

const About = () => {
  return (
    <div
      name="About"
      className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="/About.jpg"
        alt="About Background"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Animated Particles */}
      {particles.map((particle, index) => (
        <div
          key={index}
          className="absolute text-4xl animate-float"
          style={{
            left: particle.x,
            top: particle.y,
            animationDelay: particle.delay,
          }}
        >
          {particle.emoji}
        </div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl px-4">
        <motion.h2
          initial={{ x: "-100vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80, duration: 1 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Who <span className="text-yellow-300">We Are</span>
        </motion.h2>

        <motion.p
          initial={{ x: "100vw", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 80, delay: 0.5 }}
          className="text-white text-lg md:text-xl mb-8"
        >
          We are a fun and interactive learning platform for children, helping
          them explore new ideas, improve skills, and enjoy learning every day!
        </motion.p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.8 }}
          >
            <Link to="services" smooth={true} duration={500}>
              <button className="bg-yellow-300 text-green-900 font-bold px-8
               py-3 rounded-full hover:bg-yellow-400 transition duration-300">
                Our Programs
              </button>
            </Link>
          </motion.div>

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 1 }}
          >
            <Link to="contact" smooth={true} duration={500}>
              <button className="border-2 border-yellow-300 text-yellow-300 font-bold
               px-8 py-3 rounded-full hover:bg-yellow-300 hover:text-green-900 transition duration-300">
                Get in Touch
              </button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default About;
