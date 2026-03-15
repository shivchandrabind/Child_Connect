


// // src/components/Contact.jsx

// import React, { useRef } from "react";
// import { motion } from "framer-motion";
// import emailjs from "emailjs-com";

// const particles = [
//   { emoji: "📞", x: "10%", y: "30%", delay: "0s" },
//   { emoji: "✉️", x: "80%", y: "25%", delay: "2s" },
//   { emoji: "📬", x: "50%", y: "80%", delay: "4s" },
//   { emoji: "💬", x: "20%", y: "70%", delay: "6s" },
//   { emoji: "🤙", x: "70%", y: "65%", delay: "8s" },
// ];

// const Contacts = () => {
//   const formRef = useRef();

//   const sendEmail = (e) => {
//     e.preventDefault();


// emailjs.sendForm(
//   "service_r3k8xyz",
//   "template_ab12cd",
//   formRef.current,
//   "Uq9HkLM2PabcD"
// )



//       .then(
//         () => {
//           alert("Message sent successfully ✅");
//           formRef.current.reset();
//         },
//         (error) => {
//           alert("Failed to send message ❌");
//           console.error(error);
//         }
//       );
//   };

//   return (
//     <div
//       name="Contact"
//       className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden"
//     >
//       {/* Background Image */}
//       <img
//         src="/contact_bg.jpg"
//         alt="Contact Background"
//         className="absolute inset-0 w-full h-full object-cover opacity-80"
//       />

//       {/* Dark Overlay */}
//       <div className="absolute inset-0 bg-green-900/70"></div>

//       {/* Animated Particles */}
//       {particles.map((particle, index) => (
//         <div
//           key={index}
//           className="absolute text-4xl animate-float"
//           style={{
//             left: particle.x,
//             top: particle.y,
//             animationDelay: particle.delay,
//           }}
//         >
//           {particle.emoji}
//         </div>
//       ))}

//       {/* Main Content */}
//       <div className="relative z-10 max-w-2xl px-4">
//         <motion.h2
//           initial={{ scale: 0 }}
//           whileInView={{ scale: 1 }}
//           viewport={{ once: true }}
//           transition={{ type: "spring", stiffness: 80 }}
//           className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
//         >
//           Get In <span className="text-yellow-300">Touch</span>
//         </motion.h2>

//         <motion.p
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           viewport={{ once: true }}
//           transition={{ delay: 0.3 }}
//           className="text-white text-lg md:text-xl mb-8"
//         >
//           We'd love to hear from you. Let's connect and make a difference together.
//         </motion.p>

//         {/* ✅ Contact Form */}
//         <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-4">
//           <input
//             type="text"
//             name="name"
//             placeholder="Your Name"
//             required
//             className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Your Email"
//             required
//             className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
//           />
//           <textarea
//             name="message"
//             placeholder="Your Message"
//             rows="5"
//             required
//             className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
//           ></textarea>
//           <button
//             type="submit"
//             className="bg-yellow-300 text-green-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition duration-300"
//           >
//             Send Message
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contacts;


import React, { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";


const particles = [
  { emoji: "📞", x: "10%", y: "30%", delay: "0s" },
  { emoji: "✉️", x: "80%", y: "25%", delay: "2s" },
  { emoji: "📬", x: "50%", y: "80%", delay: "4s" },
  { emoji: "💬", x: "20%", y: "70%", delay: "6s" },
  { emoji: "🤙", x: "70%", y: "65%", delay: "8s" },
];

const Contacts = () => {
  const formRef = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_d3z5t1d",   // your SERVICE ID
        "template_2lh88rm",  // your TEMPLATE ID
        formRef.current,
        {
          publicKey: "ANG52xtHnh2OvszG6", // your PUBLIC KEY
        }
      )
      .then(
        () => {
          alert("Message sent successfully ✅");
          formRef.current.reset();
        },
        (error) => {
          console.error("EmailJS error:", error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <div
      name="Contact"
      className="relative w-full min-h-screen flex items-center justify-center text-center overflow-hidden"
    >
      {/* Background Image */}
      <img
        src="/contact_bg.jpg"
        alt="Contact Background"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-green-900/70"></div>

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
      <div className="relative z-10 max-w-2xl px-4">
        <motion.h2
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Get In <span className="text-yellow-300">Touch</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-white text-lg md:text-xl mb-8"
        >
          We'd love to hear from you. Let's connect and make a difference together.
        </motion.p>

        {/* ✅ Contact Form */}
        <form
          ref={formRef}
          onSubmit={sendEmail}
          className="flex flex-col gap-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="p-3 rounded-md bg-white/90 text-green-900 placeholder-green-800 focus:outline-none"
          ></textarea>

          <button
            type="submit"
            className="bg-yellow-300 text-green-900 font-bold px-8 py-3 rounded-full hover:bg-yellow-400 transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contacts;
