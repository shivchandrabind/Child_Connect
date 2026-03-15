

// // src/pages/ParentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const ParentDashboard = () => {
//   const [childEmail, setChildEmail] = useState("");
//   const [subject, setSubject] = useState("");
//   const [age, setAge] = useState(10);
//   const [numQuestions, setNumQuestions] = useState(5);
//   const [performances, setPerformances] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ================= FETCH PERFORMANCE =================
//   useEffect(() => {
//     fetchPerformance();
//   }, []);

//   const fetchPerformance = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:3000/api/task/performance",
//         { withCredentials: true }
//       );
//       setPerformances(res.data.performances || []);
//     } catch (err) {
//       console.error("❌ Performance fetch failed", err);
//     }
//   };

//   // ================= CREATE AI TASK =================
//   const createAITask = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/ai-create",
//         {
//           childEmail,
//           subject,
//           age,
//           numQuestions
//         },
//         { withCredentials: true }
//       );

//       alert("✅ AI Task created successfully!");
//       setChildEmail("");
//       setSubject("");
//       setAge(10);
//       setNumQuestions(5);
//       fetchPerformance();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error creating task");
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//       <div className="max-w-5xl mx-auto">
//         <h1 className="text-4xl font-bold text-center mb-12">
//           👨‍👩‍👧 Parent Dashboard
//         </h1>

//         {/* ================= CREATE AI TASK ================= */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
//           <h2 className="text-2xl font-semibold mb-6">➕ Create AI Task</h2>

//           <form onSubmit={createAITask} className="grid gap-6">
//             <div>
//               <label className="block mb-2 font-medium">Child Email</label>
//               <input
//                 type="email"
//                 value={childEmail}
//                 onChange={(e) => setChildEmail(e.target.value)}
//                 className="w-full p-3 border rounded-xl"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-6">
//               <div>
//                 <label className="block mb-2 font-medium">Subject</label>
//                 <input
//                   type="text"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   className="w-full p-3 border rounded-xl"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-medium">Age</label>
//                 <input
//                   type="number"
//                   value={age}
//                   onChange={(e) => setAge(e.target.value)}
//                   className="w-full p-3 border rounded-xl"
//                   min="5"
//                   max="18"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">
//                 Number of Questions
//               </label>
//               <input
//                 type="number"
//                 value={numQuestions}
//                 onChange={(e) => setNumQuestions(e.target.value)}
//                 className="w-full p-3 border rounded-xl"
//                 min="3"
//                 max="20"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-indigo-600 text-white py-4 rounded-xl font-semibold"
//             >
//               {loading ? "Generating..." : "Create AI Task"}
//             </button>
//           </form>
//         </div>

//         {/* ================= PERFORMANCE ================= */}
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <h2 className="text-2xl font-semibold mb-6">
//             📊 Child Performance
//           </h2>

//           {performances.length === 0 ? (
//             <p className="text-center text-gray-500">
//               No performance data yet
//             </p>
//           ) : (
//             <div className="grid gap-6">
//               {performances.map((perf) => (
//                 <div
//                   key={perf._id}
//                   className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border-l-4 border-green-500"
//                 >
//                   {/* HEADER */}
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-xl font-bold">
//                       {perf.assignedTo?.childName ||
//                         perf.assignedTo?.email ||
//                         "Child"}
//                     </h3>
//                     <span className="text-2xl font-bold text-green-600">
//                       {perf.score}/{perf.totalQuestions}
//                     </span>
//                   </div>

//                   {/* SUBJECT + DATE */}
//                   <div className="text-sm text-gray-600 mb-4">
//                     📚 {perf.subject} |{" "}
//                     {new Date(perf.createdAt).toLocaleDateString()}
//                   </div>

//                   {/* QUESTION ANALYSIS */}
//                   <div className="mb-6">
//                     <h4 className="font-semibold mb-2">
//                       📝 Question-wise Analysis
//                     </h4>

//                     {perf.childResponses?.length > 0 ? (
//                       perf.childResponses.map((res, idx) => (
//                         <div
//                           key={idx}
//                           className={`p-2 mb-1 rounded ${
//                             res.isCorrect
//                               ? "bg-green-100"
//                               : "bg-red-100"
//                           }`}
//                         >
//                           Q{res.questionIndex + 1} —{" "}
//                           {res.isCorrect ? "✅ Correct" : "❌ Wrong"}
//                         </div>
//                       ))
//                     ) : (
//                       <p className="text-gray-500 text-sm">
//                         No responses
//                       </p>
//                     )}
//                   </div>

//                   {/* 🚨 CHEATING EVIDENCE */}
//                   {perf.proctorLog && (
//                     <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-600 rounded-xl">
//                       <h4 className="font-semibold text-red-700 mb-2">
//                         🚨 Cheating Detected
//                       </h4>

//                       <p className="text-sm text-red-600">
//                         <b>Reason:</b> {perf.proctorLog.reason}
//                       </p>
//                       <p className="text-sm text-red-600">
//                         <b>Warnings:</b> {perf.proctorLog.warnings}
//                       </p>
//                       <p className="text-sm text-red-600 mb-3">
//                         <b>Time:</b>{" "}
//                         {new Date(
//                           perf.proctorLog.createdAt
//                         ).toLocaleString()}
//                       </p>

//                       {perf.proctorLog.screenshot && (
//                         <img
//                           src={`http://localhost:3000/${perf.proctorLog.screenshot}`}
//                           alt="Cheating Evidence"
//                           className="rounded-xl border shadow-md max-w-full"
//                           onError={(e) =>
//                             (e.target.style.display = "none")
//                           }
//                         />
//                       )}
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ParentDashboard;





// // src/pages/ParentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const ParentDashboard = () => {
//   const [childEmail, setChildEmail] = useState("");
//   const [subject, setSubject] = useState("");
//   const [age, setAge] = useState(10);
//   const [numQuestions, setNumQuestions] = useState(5);
//   const [performances, setPerformances] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // ================= FETCH PERFORMANCE =================
//   useEffect(() => {
//     fetchPerformance();
//   }, []);

//   const fetchPerformance = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:3000/api/task/performance",
//         { withCredentials: true }
//       );
//       setPerformances(res.data.performances || []);
//     } catch (err) {
//       console.error("❌ Performance fetch failed", err);
//     }
//   };

//   // ================= DELETE PERFORMANCE =================
//   const deletePerformance = async (id) => {
//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this record?"
//     );

//     if (!confirmDelete) return;

//     try {
//       await axios.delete(
//         `http://localhost:3000/api/task/delete-performance/${id}`,
//         { withCredentials: true }
//       );

//       alert("🗑 Record deleted successfully");

//       fetchPerformance();
//     } catch (err) {
//       console.error("Delete failed", err);
//       alert("❌ Delete failed");
//     }
//   };

//   // ================= CREATE AI TASK =================
//   const createAITask = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/ai-create",
//         {
//           childEmail,
//           subject,
//           age,
//           numQuestions
//         },
//         { withCredentials: true }
//       );

//       alert("✅ AI Task created successfully!");
//       setChildEmail("");
//       setSubject("");
//       setAge(10);
//       setNumQuestions(5);
//       fetchPerformance();
//     } catch (err) {
//       alert(err.response?.data?.message || "Error creating task");
//     }

//     setLoading(false);
//   };


  
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
//       <div className="max-w-5xl mx-auto">

//         <h1 className="text-4xl font-bold text-center mb-12">
//           👨‍👩‍👧 Parent Dashboard
//         </h1>

//         {/* ================= CREATE AI TASK ================= */}
//         <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
//           <h2 className="text-2xl font-semibold mb-6">➕ Create AI Task</h2>

//           <form onSubmit={createAITask} className="grid gap-6">
//             <div>
//               <label className="block mb-2 font-medium">Child Email</label>
//               <input
//                 type="email"
//                 value={childEmail}
//                 onChange={(e) => setChildEmail(e.target.value)}
//                 className="w-full p-3 border rounded-xl"
//                 required
//               />
//             </div>

//             <div className="grid grid-cols-2 gap-6">
//               <div>
//                 <label className="block mb-2 font-medium">Subject</label>
//                 <input
//                   type="text"
//                   value={subject}
//                   onChange={(e) => setSubject(e.target.value)}
//                   className="w-full p-3 border rounded-xl"
//                   required
//                 />
//               </div>

//               <div>
//                 <label className="block mb-2 font-medium">Age</label>
//                 <input
//                   type="number"
//                   value={age}
//                   onChange={(e) => setAge(e.target.value)}
//                   className="w-full p-3 border rounded-xl"
//                   min="5"
//                   max="18"
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block mb-2 font-medium">
//                 Number of Questions
//               </label>
//               <input
//                 type="number"
//                 value={numQuestions}
//                 onChange={(e) => setNumQuestions(e.target.value)}
//                 className="w-full p-3 border rounded-xl"
//                 min="3"
//                 max="20"
//               />
//             </div>

//             <button
//               type="submit"
//               disabled={loading}
//               className="bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
//             >
//               {loading ? "Generating..." : "Create AI Task"}
//             </button>
//           </form>
//         </div>

//         {/* ================= PERFORMANCE ================= */}
//         <div className="bg-white rounded-2xl shadow-xl p-8">
//           <h2 className="text-2xl font-semibold mb-6">
//             📊 Child Performance
//           </h2>

//           {performances.length === 0 ? (
//             <p className="text-center text-gray-500">
//               No performance data yet
//             </p>
//           ) : (
//             <div className="grid gap-6">

//               {performances.map((perf) => (

//                 <div
//                   key={perf._id}
//                   className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border-l-4 border-green-500 relative"
//                 >

//                   {/* DELETE BUTTON */}
//                   <button
//                     onClick={() => deletePerformance(perf._id)}
//                     className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm shadow"
//                   >
//                     🗑 Delete
//                   </button>

//                   {/* HEADER */}
//                   <div className="flex justify-between items-center mb-4">
//                     <h3 className="text-xl font-bold">
//                       {perf.assignedTo?.childName ||
//                         perf.assignedTo?.email ||
//                         "Child"}
//                     </h3>

//                     <span className="text-2xl font-bold text-green-600">
//                       {perf.score}/{perf.totalQuestions}
//                     </span>
//                   </div>

//                   {/* SUBJECT + DATE */}
//                   <div className="text-sm text-gray-600 mb-4">
//                     📚 {perf.subject} |{" "}
//                     {new Date(perf.createdAt).toLocaleDateString()}
//                   </div>

//                   {/* QUESTION ANALYSIS */}
//                   <div className="mb-6">
//                     <h4 className="font-semibold mb-2">
//                       📝 Question-wise Analysis
//                     </h4>

//                     {perf.childResponses?.length > 0 ? (
//                       perf.childResponses.map((res, idx) => (
//                         <div
//                           key={idx}
//                           className={`p-2 mb-1 rounded ${
//                             res.isCorrect
//                               ? "bg-green-100"
//                               : "bg-red-100"
//                           }`}
//                         >
//                           Q{res.questionIndex + 1} —{" "}
//                           {res.isCorrect ? "✅ Correct" : "❌ Wrong"}
//                         </div>
//                       ))
//                     ) : (
//                       <p className="text-gray-500 text-sm">
//                         No responses
//                       </p>
//                     )}
//                   </div>


                  

//                   {/* CHEATING EVIDENCE */}
//                   {perf.proctorLog && (
//                     <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-600 rounded-xl">
//                       <h4 className="font-semibold text-red-700 mb-2">
//                         🚨 Cheating Detected
//                       </h4>

//                       <p className="text-sm text-red-600">
//                         <b>Reason:</b> {perf.proctorLog.reason}
//                       </p>

//                       <p className="text-sm text-red-600">
//                         <b>Warnings:</b> {perf.proctorLog.warnings}
//                       </p>

//                       <p className="text-sm text-red-600 mb-3">
//                         <b>Time:</b>{" "}
//                         {new Date(
//                           perf.proctorLog.createdAt
//                         ).toLocaleString()}
//                       </p>

//                       {perf.proctorLog.screenshot && (
//                         <img
//                           src={`http://localhost:3000/${perf.proctorLog.screenshot}`}
//                           alt="Cheating Evidence"
//                           className="rounded-xl border shadow-md max-w-full"
//                           onError={(e) =>
//                             (e.target.style.display = "none")
//                           }
//                         />
//                       )}
//                     </div>
//                   )}

//                 </div>
//               ))}

//             </div>
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default ParentDashboard;















// src/pages/ParentDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const ParentDashboard = () => {
  const [childEmail, setChildEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [age, setAge] = useState(10);
  const [numQuestions, setNumQuestions] = useState(5);
  const [performances, setPerformances] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================= FETCH PERFORMANCE =================
  useEffect(() => {
    fetchPerformance();
  }, []);

  const fetchPerformance = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/api/task/performance",
        { withCredentials: true }
      );
      setPerformances(res.data.performances || []);
    } catch (err) {
      console.error("❌ Performance fetch failed", err);
    }
  };

  // ================= DELETE PERFORMANCE =================
  const deletePerformance = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this record?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `http://localhost:3000/api/task/delete-performance/${id}`,
        { withCredentials: true }
      );

      alert("🗑 Record deleted successfully");

      fetchPerformance();
    } catch (err) {
      console.error("Delete failed", err);
      alert("❌ Delete failed");
    }
  };

  // ================= DEDUCT COINS =================
  // ================= DEDUCT COINS =================
const deductCoins = async (childId) => {

  const coins = prompt("Enter coins to deduct:");

  if (!coins || isNaN(coins)) {
    alert("Enter valid number");
    return;
  }

  try {

    await axios.post(
      "http://localhost:3000/api/task/deduct-coins",
      {
        childId,
        coins: Number(coins)
      },
      { withCredentials: true }
    );

    alert(`💰 ${coins} coins deducted successfully`);

  } catch (err) {

    console.error(err);
    alert("❌ Coin deduction failed");

  }

};

  // ================= CREATE AI TASK =================
  const createAITask = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:3000/api/task/ai-create",
        {
          childEmail,
          subject,
          age,
          numQuestions
        },
        { withCredentials: true }
      );

      alert("✅ AI Task created successfully!");
      setChildEmail("");
      setSubject("");
      setAge(10);
      setNumQuestions(5);
      fetchPerformance();
    } catch (err) {
      alert(err.response?.data?.message || "Error creating task");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-12">
          👨‍👩‍👧 Parent Dashboard
        </h1>

        {/* ================= CREATE AI TASK ================= */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h2 className="text-2xl font-semibold mb-6">➕ Create AI Task</h2>

          <form onSubmit={createAITask} className="grid gap-6">
            <div>
              <label className="block mb-2 font-medium">Child Email</label>
              <input
                type="email"
                value={childEmail}
                onChange={(e) => setChildEmail(e.target.value)}
                className="w-full p-3 border rounded-xl"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-medium">Subject</label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-3 border rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 font-medium">Age</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full p-3 border rounded-xl"
                  min="5"
                  max="18"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Number of Questions
              </label>
              <input
                type="number"
                value={numQuestions}
                onChange={(e) => setNumQuestions(e.target.value)}
                className="w-full p-3 border rounded-xl"
                min="3"
                max="20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 text-white py-4 rounded-xl font-semibold hover:bg-indigo-700 transition"
            >
              {loading ? "Generating..." : "Create AI Task"}
            </button>
          </form>
        </div>

        {/* ================= PERFORMANCE ================= */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-semibold mb-6">
            📊 Child Performance
          </h2>

          {performances.length === 0 ? (
            <p className="text-center text-gray-500">
              No performance data yet
            </p>
          ) : (
            <div className="grid gap-6">

              {performances.map((perf) => (

                <div
                  key={perf._id}
                  className="p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border-l-4 border-green-500 relative"
                >

                  {/* DELETE BUTTON */}
                  <button
                    onClick={() => deletePerformance(perf._id)}
                    className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm shadow"
                  >
                    🗑 Delete
                  </button>

                  {/* HEADER */}
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">
                      {perf.assignedTo?.childName ||
                        perf.assignedTo?.email ||
                        "Child"}
                    </h3>

                    <span className="text-2xl font-bold text-green-600">
                      {perf.score}/{perf.totalQuestions}
                    </span>
                  </div>

                  {/* SUBJECT + DATE */}
                  <div className="text-sm text-gray-600 mb-4">
                    📚 {perf.subject} |{" "}
                    {new Date(perf.createdAt).toLocaleDateString()}
                  </div>

                  {/* QUESTION ANALYSIS */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-2">
                      📝 Question-wise Analysis
                    </h4>

                    {perf.childResponses?.length > 0 ? (
                      perf.childResponses.map((res, idx) => (
                        <div
                          key={idx}
                          className={`p-2 mb-1 rounded ${
                            res.isCorrect
                              ? "bg-green-100"
                              : "bg-red-100"
                          }`}
                        >
                          Q{res.questionIndex + 1} —{" "}
                          {res.isCorrect ? "✅ Correct" : "❌ Wrong"}
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 text-sm">
                        No responses
                      </p>
                    )}
                  </div>

                  {/* CHEATING EVIDENCE */}
                  {perf.proctorLog && (
                    <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-600 rounded-xl">

                      <h4 className="font-semibold text-red-700 mb-2">
                        🚨 Cheating Detected
                      </h4>

                      <p className="text-sm text-red-600">
                        <b>Reason:</b> {perf.proctorLog.reason}
                      </p>

                      <p className="text-sm text-red-600">
                        <b>Warnings:</b> {perf.proctorLog.warnings}
                      </p>

                      <p className="text-sm text-red-600 mb-3">
                        <b>Time:</b>{" "}
                        {new Date(
                          perf.proctorLog.createdAt
                        ).toLocaleString()}
                      </p>

                      {perf.proctorLog.screenshot && (
                        <img
                          src={`http://localhost:3000/${perf.proctorLog.screenshot}`}
                          alt="Cheating Evidence"
                          className="rounded-xl border shadow-md max-w-full"
                        />
                      )}

                      {/* 💰 DEDUCT COINS BUTTON */}
                      <button
  onClick={() => deductCoins(perf.assignedTo?._id)}
  className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg shadow"
>
  💰 Deduct Coins
</button>

                    </div>
                  )}

                </div>
              ))}

            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ParentDashboard;

