

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const GetStarted = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [role, setRole] = useState(null);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    setStep(2);
  };

  const handleSignup = () => {
    if (role === "student") navigate("/student/signup");
    if (role === "parent") navigate("/parent/signup");
  };

  const handleLogin = () => {
    if (role === "student") navigate("/student/login");
    if (role === "parent") navigate("/parent/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-10 rounded-xl shadow-lg max-w-xl w-full text-center">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.4 }}
            >
              <h1 className="text-3xl font-bold text-green-700 mb-6">
                Welcome to ChildConnect 🎓
              </h1>
              <p className="text-gray-600 mb-8">
                Are you a Student or a Parent?
              </p>

              <div className="flex flex-col md:flex-row justify-center gap-6">
                <button
                  onClick={() => handleRoleSelect("student")}
                  className="bg-yellow-300 px-6 py-3 rounded font-semibold hover:bg-yellow-400 transition"
                >
                  🎒 Student
                </button>
                <button
                  onClick={() => handleRoleSelect("parent")}
                  className="bg-yellow-300 px-6 py-3 rounded font-semibold hover:bg-yellow-400 transition"
                >
                  👨‍👩‍👧 Parent
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="text-2xl font-bold text-green-700 mb-6">
                {role === "student" ? "🎒 Student" : "👨‍👩‍👧 Parent"}
              </h2>

              <div className="flex justify-center gap-4">
                <button
                  onClick={handleSignup}
                  className="bg-yellow-300 px-5 py-2 rounded font-semibold hover:bg-yellow-400"
                >
                  Sign Up
                </button>

                <button
                  onClick={handleLogin}
                  className="border border-yellow-300 px-5 py-2 rounded font-semibold hover:bg-yellow-300"
                >
                  Login
                </button>
              </div>

              <button
                onClick={() => setStep(1)}
                className="mt-6 text-red-500 underline"
              >
                ← Back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GetStarted;
