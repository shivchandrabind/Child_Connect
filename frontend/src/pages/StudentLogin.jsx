// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// export default function StudentLogin() {
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await axios.post(
//         "http://localhost:3000/api/auth/child/login",
//         formData,
//         { withCredentials: true }
//       );

//       // ✅ Login success
//       alert(res.data.message || "Login successful");
//       navigate("/student/dashboard"); // 👈 redirect

//     } catch (err) {
//       console.error("Login error:", err);
//       setError(err.response?.data?.message || "Invalid email or password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
//       <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
//         <h1 className="text-2xl font-bold text-green-700 mb-6 text-center">
//           Student Login
//         </h1>

//         {error && (
//           <p className="text-red-500 mb-4 text-center">{error}</p>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             className="w-full border p-2 rounded"
//           />

//           <input
//             type="password"
//             name="password"
//             placeholder="Password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//             className="w-full border p-2 rounded"
//           />

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-yellow-300 py-2 rounded font-semibold hover:bg-yellow-400 transition"
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }


// // src/pages/StudentLogin.jsx - COMPLETE UPDATED CODE
// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// // import "./StudentLogin.css"; // Agar CSS file hai toh

// export default function StudentLogin() {
//   const navigate = useNavigate();
  
//   // ✅ Updated state with role selection
//   const [formData, setFormData] = useState({ 
//     email: "", 
//     password: "" 
//   });
//   const [role, setRole] = useState("child"); // ✅ "user" or "child"
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ Updated navigateToDashboard function
//  const navigateToDashboard = (userRole) => {
//   if (userRole === 'user') {
//     navigate("/parent/dashboard");      // ✅ FIXED: /parent/dashboard
//   } else {
//     navigate("/student/dashboard");     // ✅ FIXED: /student/dashboard
//   }
// };

//   // ✅ Updated handleSubmit with role-based login
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");

//     try {
//       const res = await axios.post(
//         `http://localhost:3000/api/auth/${role}/login`, // ✅ Dynamic role
//         formData,
//         { withCredentials: true }
//       );

//       // ✅ Success - Navigate to correct dashboard
//       alert(res.data.message || "Login successful");
//       navigateToDashboard(role); // ✅ Role-based navigation

//     } catch (err) {
//       console.error("Login error:", err);
//       setError(err.response?.data?.message || "Invalid email or password");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">
//       <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 transform hover:scale-[1.02] transition-all duration-300">
//         {/* Header */}
//         <div className="text-center mb-10">
//           <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl mx-auto mb-6 shadow-xl flex items-center justify-center">
//             <span className="text-3xl">👨‍👩‍👧‍👦</span>
//           </div>
//           <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
//             TaskMaster
//           </h1>
//           <p className="text-gray-600">Login as Parent or Student</p>
//         </div>

//         {/* Role Toggle */}
//         <div className="mb-8">
//           <div className="flex bg-gray-100 rounded-2xl p-1 shadow-inner">
//             <button
//               type="button"
//               onClick={() => setRole("user")}
//               className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
//                 role === "user"
//                   ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
//                   : "text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               👨‍👩‍👧 Parent
//             </button>
//             <button
//               type="button"
//               onClick={() => setRole("child")}
//               className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
//                 role === "child"
//                   ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg"
//                   : "text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               👨‍🎓 Student
//             </button>
//           </div>
//           <p className="text-xs text-gray-500 mt-2 text-center">
//             {role === "user" ? "Create tasks for students" : "Complete assigned tasks"}
//           </p>
//         </div>

//         {/* Login Form */}
//         <form onSubmit={handleSubmit} className="space-y-6">
//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">
//               Email
//             </label>
//             <input
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all shadow-sm"
//               placeholder="student@example.com"
//               required
//               disabled={loading}
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-semibold text-gray-700 mb-2">
//               Password
//             </label>
//             <input
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all shadow-sm"
//               placeholder="Enter your password"
//               required
//               disabled={loading}
//             />
//           </div>

//           {error && (
//             <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
//               {error}
//             </div>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
//           >
//             {loading ? (
//               <span className="flex items-center justify-center">
//                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
//                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
//                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
//                 </svg>
//                 Logging in...
//               </span>
//             ) : (
//               `Login as ${role === "user" ? "Parent" : "Student"}`
//             )}
//           </button>
//         </form>

//         {/* Register Links */}
//         <div className="mt-8 text-center space-y-4">
//           <p className="text-sm text-gray-600">
//             Don't have an account? 
//             <a href="#" className="font-semibold text-blue-600 hover:text-blue-700 ml-1">
//               Register here
//             </a>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }















// src/pages/StudentLogin.jsx - COMPLETE FIXED VERSION
import React, { useState } from "react";
import axios from "axios";
// import { useNavigate } from "react-router-dom";

export default function StudentLogin() {
  // const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [role, setRole] = useState("child");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const navigateToDashboard = (userRole) => {
    if (userRole === 'user') {
      window.location.href = "/parent/dashboard";     // ✅ Direct navigation (ProtectedRoute bypass)
    } else {
      window.location.href = "/student/dashboard";    // ✅ Direct navigation (ProtectedRoute bypass)
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        `http://localhost:3000/api/auth/${role}/login`,
        formData,
        { withCredentials: true }
      );

      alert(res.data.message || "Login successful");
      navigateToDashboard(role);

    } catch (err) {
      console.error("Login error:", err);
      setError(err.response?.data?.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  // ✅ SAME UI CODE (no change)
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">
      {/* ... tumhara pura UI code same rahega ... */}
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 transform hover:scale-[1.02] transition-all duration-300">
        {/* Header, Role Toggle, Form - sab same */}
        <div className="text-center mb-10">
          <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl mx-auto mb-6 shadow-xl flex items-center justify-center">
            <span className="text-3xl">👨‍👩‍👧‍👦</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-2">
            TaskMaster
          </h1>
          <p className="text-gray-600">Login as Parent or Student</p>
        </div>

        <div className="mb-8">
          <div className="flex bg-gray-100 rounded-2xl p-1 shadow-inner">
            <button
              type="button"
              onClick={() => setRole("user")}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                role === "user"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              👨‍👩‍👧 Parent
            </button>
            <button
              type="button"
              onClick={() => setRole("child")}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
                role === "child"
                  ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-lg"
                  : "text-gray-700 hover:bg-gray-200"
              }`}
            >
              👨‍🎓 Student
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            {role === "user" ? "Create tasks for students" : "Complete assigned tasks"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all shadow-sm"
              placeholder="student@example.com"
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-4 border border-gray-300 rounded-2xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all shadow-sm"
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-200 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Logging in...
              </span>
            ) : (
              `Login as ${role === "user" ? "Parent" : "Student"}`
            )}
          </button>
        </form>

        <div className="mt-8 text-center space-y-4">
          <p className="text-sm text-gray-600">
            Don't have an account? 
            <a href="#" className="font-semibold text-blue-600 hover:text-blue-700 ml-1">
              Register here
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
