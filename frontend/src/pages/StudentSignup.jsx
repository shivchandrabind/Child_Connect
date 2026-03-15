

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function StudentSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    childName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false); // ✅ NEW

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:3000/api/auth/child/register",
        formData,
        { withCredentials: true }
      );

      setSuccess(true); // ✅ show login option
      alert(res.data.message || "Signup successful");

    } catch (err) {
      console.error("Signup error:", err);
      setError(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Student Signup
        </h1>

        {error && (
          <p className="text-red-500 mb-4 text-center">{error}</p>
        )}

        {success && (
          <p className="text-green-600 mb-4 text-center font-semibold">
            ✅ Signup successful! You can login now.
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="childName"
            placeholder="Full Name"
            value={formData.childName}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          {/* ✅ BUTTON ROW */}
          <div className="flex gap-3">
            <button
              type="submit"
              disabled={loading}
              className="w-1/2 bg-yellow-300 py-2 rounded font-semibold hover:bg-yellow-400 transition"
            >
              {loading ? "Signing up..." : "Sign Up"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/student/login")}
              className="w-1/2 border border-yellow-300 py-2 rounded font-semibold hover:bg-yellow-100 transition"
            >
              Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
