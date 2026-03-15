import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function CreateTask() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    subject: "",
    age: "",
    title: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      await axios.post(
        "http://localhost:3000/api/task/create",
        formData,
        { withCredentials: true } // 🔴 VERY IMPORTANT
      );

      alert("Task created successfully");
      navigate("/parent/dashboard");

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Task creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-green-700 mb-6 text-center">
          Create Task
        </h1>

        {error && <p className="text-red-500 mb-4 text-center">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="title"
            placeholder="Task Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <select
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          >
            <option value="">Select Subject</option>
            <option value="Math">Math</option>
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="History">History</option>
            <option value="Geography">Geography</option>
            <option value="Poems">Poems</option>
          </select>

          <input
            type="number"
            name="age"
            placeholder="Child Age"
            value={formData.age}
            onChange={handleChange}
            required
            className="w-full border p-2 rounded"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-300 py-2 rounded font-semibold hover:bg-yellow-400"
          >
            {loading ? "Creating..." : "Create Task"}
          </button>
        </form>
      </div>
    </div>
  );
}
