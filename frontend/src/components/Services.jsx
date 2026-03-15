
import React from "react";
import { motion } from "framer-motion";

const particles = [
  { emoji: "📚", x: "20%", y: "15%", delay: "0s" },   // Books
  { emoji: "✏️", x: "60%", y: "25%", delay: "2s" },   // Pencil
  { emoji: "🧠", x: "30%", y: "80%", delay: "4s" },   // Brain
  { emoji: "🧮", x: "85%", y: "65%", delay: "6s" },   // Math
  { emoji: "🧩", x: "10%", y: "70%", delay: "8s" },   // Puzzle
];

const Services = () => {
  return (
    <div
      name="Services"
      className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="/ChatGPT Image Dec 15, 2025, 04_34_56 PM.png"
        alt="Learning Background"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Animated Learning Emojis */}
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
      <div className="relative z-10 max-w-4xl px-4">
        <motion.h2
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          What <span className="text-yellow-300">Kids Learn</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white text-lg md:text-xl mb-8"
        >
          Fun, interactive, and easy learning experiences designed especially
          for children.
        </motion.p>

        {/* Learning Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          {[
            {
              title: "Interactive Lessons",
              icon: "📖",
              desc: "Engaging lessons with stories, visuals, and activities.",
            },
            {
              title: "Math & Logic",
              icon: "🔢",
              desc: "Build strong math skills with games and puzzles.",
            },
            {
              title: "Creative Learning",
              icon: "🎨",
              desc: "Encourage creativity through drawing and fun tasks.",
            },
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + index * 0.2 }}
              className="bg-white/90 p-6 rounded-xl shadow-lg hover:scale-105 transition-all text-indigo-900"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
              <p className="text-base">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
