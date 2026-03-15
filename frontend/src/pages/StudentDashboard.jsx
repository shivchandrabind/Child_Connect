


// // src/pages/StudentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const StudentDashboard = () => {
//   const [tasks, setTasks] = useState([]);
//   const [currentTask, setCurrentTask] = useState(null);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(true);

//   // ================= FETCH TASKS =================
//   useEffect(() => {
//     fetchTasks();
//   }, []);

// const fetchTasks = async () => {
//   try {
//     const res = await axios.get(
//       "http://localhost:3000/api/task/my-tasks",
//       { withCredentials: true }
//     );
//     setTasks(res.data.tasks || []);
//   } catch (err) {
//     console.error("❌ Failed to load tasks", err);
//     alert("Failed to load tasks");
//   } finally {
//     setLoading(false);
//   }
// };






// // // ================= AUTO CHEATING CHECK =================

// useEffect(() => {
//   let timer;

//   if (currentTask) {
//     timer = setInterval(async () => {
//       try {
//         const res = await axios.get(
//           "http://localhost:3000/api/task/status",
//           { withCredentials: true }
//         );

//         console.log("STATUS API:", res.data);

//         // 🔥 sirf backend ke real signal pe react
//         if (res.data.terminated === true) {
//           alert("🚨 Exam terminated due to cheating.");

//           setCurrentTask(null);
//           setCurrentQuestion(0);
//           setAnswers({});
//           fetchTasks();
//         }

//       } catch (err) {
//         console.error("Status check failed", err);
//       }
//     }, 3000);
//   }

//   return () => timer && clearInterval(timer);
// }, [currentTask]);














//   // // ================= START TASK =================
//   const startTask = async (task) => {
//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/start",
//         { taskId: task._id },
//         { withCredentials: true }
//       );

//       setCurrentTask(task);
//       setCurrentQuestion(0);
//       setAnswers({});
//     } catch {
//       alert("Unable to start task");
//     }
//   };















//   // ================= SUBMIT ANSWER =================
//   const submitAnswer = async (qIndex, selected) => {
//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/answer",
//         {
//           taskId: currentTask._id,
//           questionIndex: qIndex,
//           selectedAnswer: selected
//         },
//         { withCredentials: true }
//       );

//       setAnswers(prev => ({ ...prev, [qIndex]: selected }));
//     } catch {
//       alert("Answer submit failed");
//     }
//   };









// // ================= MANUAL SUBMIT (FINAL CAMERA SAFE) =================
// const submitTask = async () => {
//   try {
//     // 🛑 STOP CAMERA FIRST
//     await fetch("http://127.0.0.1:8000/stop-exam", {
//       method: "POST"
//     });

//     console.log("🛑 Camera stop signal sent");

//     // ✅ SUBMIT TASK TO NODE BACKEND
//     await axios.post(
//       "http://localhost:3000/api/task/submit",
//       { taskId: currentTask._id },
//       { withCredentials: true }
//     );

//     alert("✅ Task submitted & camera stopped");

//     // 🔄 RESET UI
//     setCurrentTask(null);
//     setCurrentQuestion(0);
//     setAnswers({});
//     fetchTasks();

//   } catch (err) {
//     console.error("Submit task error:", err);
//     alert("❌ Task submit failed");
//   }
// };



// // ================= TAB SWITCH DETECTION =================
// useEffect(() => {
//   const handleVisibilityChange = () => {
//     // 🔥 sirf tab-switch tab count ho jab exam chal raha ho
//     if (document.hidden && currentTask) {
//       console.log("🚨 Tab switched detected");

//       fetch("http://127.0.0.1:8000/tab-switch", {
//         method: "POST"
//       }).catch(err => {
//         console.error("Tab switch API failed", err);
//       });
//     }
//   };

//   document.addEventListener("visibilitychange", handleVisibilityChange);

//   return () => {
//     document.removeEventListener("visibilitychange", handleVisibilityChange);
//   };
// }, [currentTask]);
















//   if (loading) return <div className="p-10">Loading...</div>;

//   // ================= TASK LIST =================
//   if (!currentTask) {
//     return (
//       <div className="min-h-screen p-8 bg-purple-50">
//         <h1 className="text-3xl font-bold mb-6">👨‍🎓 Student Dashboard</h1>

//         {tasks.length === 0 ? (
//           <p>No tasks assigned</p>
//         ) : (
//           tasks.map(task => (
//             <div key={task._id} className="bg-white p-6 mb-4 rounded-xl shadow">
//               <h3 className="text-xl font-bold">{task.title}</h3>
//               <p className="mb-3">📚 {task.subject}</p>

//               <button
//                 onClick={() => startTask(task)}
//                 className="bg-green-600 text-white px-6 py-3 rounded-xl"
//               >
//                 🚀 Start Task
//               </button>
//             </div>
//           ))
//         )}
//       </div>
//     );
//   }

//   // ================= QUESTION VIEW =================
//   const q = currentTask.aiQuestions[currentQuestion];
//   const total = currentTask.aiQuestions.length;

//   return (
//     <div className="min-h-screen p-8 bg-indigo-50">
//       <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">
//         <h2 className="text-xl font-bold mb-6">
//           Q{currentQuestion + 1}. {q.question}
//         </h2>

//         {q.options.map((opt, i) => (
//           <button
//             key={i}
//             onClick={() => submitAnswer(currentQuestion, i)}
//             className={`w-full p-4 mb-3 border rounded-xl ${
//               answers[currentQuestion] === i ? "bg-blue-100" : ""
//             }`}
//           >
//             {String.fromCharCode(65 + i)}. {opt}
//           </button>
//         ))}

//         <div className="flex justify-between mt-6">
//           {currentQuestion > 0 && (
//             <button
//               onClick={() => setCurrentQuestion(q => q - 1)}
//               className="px-6 py-3 bg-gray-200 rounded-xl"
//             >
//               Previous
//             </button>
//           )}

//           {currentQuestion < total - 1 ? (
//             <button
//               onClick={() => setCurrentQuestion(q => q + 1)}
//               className="px-6 py-3 bg-blue-600 text-white rounded-xl"
//             >
//               Next
//             </button>
//           ) : (
//             <button
//               onClick={submitTask}
//               className="px-6 py-3 bg-green-600 text-white rounded-xl"
//             >
//               Submit Task
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;





// // src/pages/StudentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const StudentDashboard = () => {
//   const [tasks, setTasks] = useState([]);
//   const [currentTask, setCurrentTask] = useState(null);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(true);

//   // ⭐ DUMMY COINS STATE
//   const [coins, setCoins] = useState(
//     parseInt(localStorage.getItem("childCoins")) || 0
//   );

//   // ================= FETCH TASKS =================
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {
//       const res = await axios.get(
//         "http://localhost:3000/api/task/my-tasks",
//         { withCredentials: true }
//       );
//       setTasks(res.data.tasks || []);
//     } catch (err) {
//       console.error("❌ Failed to load tasks", err);
//       alert("Failed to load tasks");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ================= AUTO CHEATING CHECK =================
//   useEffect(() => {
//     let timer;

//     if (currentTask) {
//       timer = setInterval(async () => {
//         try {
//           const res = await axios.get(
//             "http://localhost:3000/api/task/status",
//             { withCredentials: true }
//           );

//           if (res.data.terminated === true) {
//             alert("🚨 Exam terminated due to cheating.");

//             setCurrentTask(null);
//             setCurrentQuestion(0);
//             setAnswers({});
//             fetchTasks();
//           }
//         } catch (err) {
//           console.error("Status check failed", err);
//         }
//       }, 3000);
//     }

//     return () => timer && clearInterval(timer);
//   }, [currentTask]);

//   // ================= START TASK =================
//   const startTask = async (task) => {
//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/start",
//         { taskId: task._id },
//         { withCredentials: true }
//       );

//       setCurrentTask(task);
//       setCurrentQuestion(0);
//       setAnswers({});
//     } catch {
//       alert("Unable to start task");
//     }
//   };

//   // ================= SUBMIT ANSWER =================
//   const submitAnswer = async (qIndex, selected) => {
//     try {
//       await axios.post(
//         "http://localhost:3000/api/task/answer",
//         {
//           taskId: currentTask._id,
//           questionIndex: qIndex,
//           selectedAnswer: selected
//         },
//         { withCredentials: true }
//       );

//       setAnswers(prev => ({ ...prev, [qIndex]: selected }));
//     } catch {
//       alert("Answer submit failed");
//     }
//   };

//   // ================= SUBMIT TASK =================
//   const submitTask = async () => {
//     try {

//       await fetch("http://127.0.0.1:8000/stop-exam", {
//         method: "POST"
//       });

//       const res = await axios.post(
//         "http://localhost:3000/api/task/submit",
//         { taskId: currentTask._id },
//         { withCredentials: true }
//       );

//       alert("✅ Task submitted");

//       // ⭐ CALCULATE DUMMY REWARD
//       const score = res.data?.score || 0;
//       const total = res.data?.totalQuestions || 1;
//       const percent = (score / total) * 100;

//       let reward = 10;

//       if (percent >= 90) reward = 100;
//       else if (percent >= 70) reward = 70;
//       else if (percent >= 50) reward = 40;

//       const newCoins = coins + reward;

//       setCoins(newCoins);
//       localStorage.setItem("childCoins", newCoins);

//       alert(`🎉 You earned ${reward} coins!`);

//       setCurrentTask(null);
//       setCurrentQuestion(0);
//       setAnswers({});
//       fetchTasks();

//     } catch (err) {
//       console.error("Submit task error:", err);
//       alert("❌ Task submit failed");
//     }
//   };

//   // ================= TAB SWITCH DETECTION =================
//   useEffect(() => {
//     const handleVisibilityChange = () => {
//       if (document.hidden && currentTask) {
//         fetch("http://127.0.0.1:8000/tab-switch", {
//           method: "POST"
//         });
//       }
//     };

//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     return () => {
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//     };
//   }, [currentTask]);

//   if (loading) return <div className="p-10">Loading...</div>;

//   // ================= TASK LIST =================
//   if (!currentTask) {
//     return (
//       <div className="min-h-screen p-8 bg-purple-50">

//         {/* ⭐ CHILD COINS DISPLAY */}
//         <div className="flex justify-between items-center mb-6">
//           <h1 className="text-3xl font-bold">👨‍🎓 Student Dashboard</h1>

//           <div className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow">
//             🪙 Total Coins: {coins}
//           </div>
//         </div>

//         {tasks.length === 0 ? (
//           <p>No tasks assigned</p>
//         ) : (
//           tasks.map(task => (
//             <div key={task._id} className="bg-white p-6 mb-4 rounded-xl shadow">
//               <h3 className="text-xl font-bold">{task.title}</h3>
//               <p className="mb-3">📚 {task.subject}</p>

//               <button
//                 onClick={() => startTask(task)}
//                 className="bg-green-600 text-white px-6 py-3 rounded-xl"
//               >
//                 🚀 Start Task
//               </button>
//             </div>
//           ))
//         )}
//       </div>
//     );
//   }

//   // ================= QUESTION VIEW =================
//   const q = currentTask.aiQuestions[currentQuestion];
//   const total = currentTask.aiQuestions.length;

//   return (
//     <div className="min-h-screen p-8 bg-indigo-50">
//       <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

//         {/* ⭐ COINS DISPLAY */}
//         <div className="text-right mb-4 font-bold text-yellow-600">
//           🪙 Coins: {coins}
//         </div>

//         <h2 className="text-xl font-bold mb-6">
//           Q{currentQuestion + 1}. {q.question}
//         </h2>

//         {q.options.map((opt, i) => (
//           <button
//             key={i}
//             onClick={() => submitAnswer(currentQuestion, i)}
//             className={`w-full p-4 mb-3 border rounded-xl ${
//               answers[currentQuestion] === i ? "bg-blue-100" : ""
//             }`}
//           >
//             {String.fromCharCode(65 + i)}. {opt}
//           </button>
//         ))}

//         <div className="flex justify-between mt-6">
//           {currentQuestion > 0 && (
//             <button
//               onClick={() => setCurrentQuestion(q => q - 1)}
//               className="px-6 py-3 bg-gray-200 rounded-xl"
//             >
//               Previous
//             </button>
//           )}

//           {currentQuestion < total - 1 ? (
//             <button
//               onClick={() => setCurrentQuestion(q => q + 1)}
//               className="px-6 py-3 bg-blue-600 text-white rounded-xl"
//             >
//               Next
//             </button>
//           ) : (
//             <button
//               onClick={submitTask}
//               className="px-6 py-3 bg-green-600 text-white rounded-xl"
//             >
//               Submit Task
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;








// // src/pages/StudentDashboard.jsx
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const StudentDashboard = () => {

//   const [tasks, setTasks] = useState([]);
//   const [currentTask, setCurrentTask] = useState(null);
//   const [currentQuestion, setCurrentQuestion] = useState(0);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(true);

//   // ⭐ COINS FROM DATABASE
//   const [coins, setCoins] = useState(0);


//   // ================= FETCH TASKS =================
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   const fetchTasks = async () => {
//     try {

//       const res = await axios.get(
//         "http://localhost:3000/api/task/my-tasks",
//         { withCredentials: true }
//       );

//       setTasks(res.data.tasks || []);

//     } catch (err) {

//       console.error("❌ Failed to load tasks", err);
//       alert("Failed to load tasks");

//     } finally {

//       setLoading(false);

//     }
//   };


//   // ================= FETCH CHILD COINS =================
//   useEffect(() => {

//     const fetchCoins = async () => {

//       try {

//         const res = await axios.get(
//           "http://localhost:3000/api/child/me",
//           { withCredentials: true }
//         );

//         setCoins(res.data.coins || 0);

//       } catch (err) {

//         console.error("❌ Failed to fetch coins", err);

//       }

//     };

//     fetchCoins();

//     const timer = setInterval(fetchCoins, 5000);

//     return () => clearInterval(timer);

//   }, []);



//   // ================= AUTO CHEATING CHECK =================
//   useEffect(() => {

//     let timer;

//     if (currentTask) {

//       timer = setInterval(async () => {

//         try {

//           const res = await axios.get(
//             "http://localhost:3000/api/task/status",
//             { withCredentials: true }
//           );

//           if (res.data.terminated === true) {

//             alert("🚨 Exam terminated due to cheating.");

//             setCurrentTask(null);
//             setCurrentQuestion(0);
//             setAnswers({});
//             fetchTasks();

//           }

//         } catch (err) {

//           console.error("Status check failed", err);

//         }

//       }, 3000);

//     }

//     return () => timer && clearInterval(timer);

//   }, [currentTask]);



//   // ================= START TASK =================
//   const startTask = async (task) => {

//     try {

//       await axios.post(
//         "http://localhost:3000/api/task/start",
//         { taskId: task._id },
//         { withCredentials: true }
//       );

//       setCurrentTask(task);
//       setCurrentQuestion(0);
//       setAnswers({});

//     } catch {

//       alert("Unable to start task");

//     }

//   };



//   // ================= SUBMIT ANSWER =================
//   const submitAnswer = async (qIndex, selected) => {

//     try {

//       await axios.post(
//         "http://localhost:3000/api/task/answer",
//         {
//           taskId: currentTask._id,
//           questionIndex: qIndex,
//           selectedAnswer: selected
//         },
//         { withCredentials: true }
//       );

//       setAnswers(prev => ({ ...prev, [qIndex]: selected }));

//     } catch {

//       alert("Answer submit failed");

//     }

//   };



//   // ================= SUBMIT TASK =================
//   const submitTask = async () => {

//     try {

//       await fetch("http://127.0.0.1:8000/stop-exam", {
//         method: "POST"
//       });

//       const res = await axios.post(
//         "http://localhost:3000/api/task/submit",
//         { taskId: currentTask._id },
//         { withCredentials: true }
//       );

//       alert("✅ Task submitted");

//       // ⭐ REWARD SYSTEM
//       const score = res.data?.score || 0;
//       const total = res.data?.totalQuestions || 1;

//       const percent = (score / total) * 100;

//       let reward = 10;

//       if (percent >= 90) reward = 100;
//       else if (percent >= 70) reward = 70;
//       else if (percent >= 50) reward = 40;

//       const newCoins = coins + reward;

//       setCoins(newCoins);

//       alert(`🎉 You earned ${reward} coins!`);

//       setCurrentTask(null);
//       setCurrentQuestion(0);
//       setAnswers({});

//       fetchTasks();

//     } catch (err) {

//       console.error("Submit task error:", err);
//       alert("❌ Task submit failed");

//     }

//   };


  
//   // ================= TAB SWITCH DETECTION =================
//   useEffect(() => {

//     const handleVisibilityChange = () => {

//       if (document.hidden && currentTask) {

//         fetch("http://127.0.0.1:8000/tab-switch", {
//           method: "POST"
//         });

//       }

//     };

//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     return () => {
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//     };

//   }, [currentTask]);



//   if (loading) return <div className="p-10">Loading...</div>;



//   // ================= TASK LIST =================
//   if (!currentTask) {

//     return (

//       <div className="min-h-screen p-8 bg-purple-50">

//         <div className="flex justify-between items-center mb-6">

//           <h1 className="text-3xl font-bold">
//             👨‍🎓 Student Dashboard
//           </h1>

//           <div className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow">
//             🪙 Total Coins: {coins}
//           </div>

//         </div>

//         {tasks.length === 0 ? (

//           <p>No tasks assigned</p>

//         ) : (

//           tasks.map(task => (

//             <div key={task._id} className="bg-white p-6 mb-4 rounded-xl shadow">

//               <h3 className="text-xl font-bold">{task.title}</h3>

//               <p className="mb-3">
//                 📚 {task.subject}
//               </p>

//               <button
//                 onClick={() => startTask(task)}
//                 className="bg-green-600 text-white px-6 py-3 rounded-xl"
//               >
//                 🚀 Start Task
//               </button>

//             </div>

//           ))

//         )}

//       </div>

//     );

//   }



//   // ================= QUESTION VIEW =================
//   const q = currentTask.aiQuestions[currentQuestion];
//   const total = currentTask.aiQuestions.length;



//   return (

//     <div className="min-h-screen p-8 bg-indigo-50">

//       <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

//         <div className="text-right mb-4 font-bold text-yellow-600">
//           🪙 Coins: {coins}
//         </div>

//         <h2 className="text-xl font-bold mb-6">
//           Q{currentQuestion + 1}. {q.question}
//         </h2>

//         {q.options.map((opt, i) => (

//           <button
//             key={i}
//             onClick={() => submitAnswer(currentQuestion, i)}
//             className={`w-full p-4 mb-3 border rounded-xl ${
//               answers[currentQuestion] === i ? "bg-blue-100" : ""
//             }`}
//           >
//             {String.fromCharCode(65 + i)}. {opt}
//           </button>

//         ))}

//         <div className="flex justify-between mt-6">

//           {currentQuestion > 0 && (

//             <button
//               onClick={() => setCurrentQuestion(q => q - 1)}
//               className="px-6 py-3 bg-gray-200 rounded-xl"
//             >
//               Previous
//             </button>

//           )}

//           {currentQuestion < total - 1 ? (

//             <button
//               onClick={() => setCurrentQuestion(q => q + 1)}
//               className="px-6 py-3 bg-blue-600 text-white rounded-xl"
//             >
//               Next
//             </button>

//           ) : (

//             <button
//               onClick={submitTask}
//               className="px-6 py-3 bg-green-600 text-white rounded-xl"
//             >
//               Submit Task
//             </button>

//           )}

//         </div>

//       </div>

//     </div>

//   );

// };

// export default StudentDashboard;




















// src/pages/StudentDashboard.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";

const StudentDashboard = () => {

  const [tasks, setTasks] = useState([]);
  const [currentTask, setCurrentTask] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);

  // ⭐ COINS FROM DATABASE
  const [coins, setCoins] = useState(0);


  // ================= FETCH TASKS =================
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {

      const res = await axios.get(
        "http://localhost:3000/api/task/my-tasks",
        { withCredentials: true }
      );

      setTasks(res.data.tasks || []);

    } catch (err) {

      console.error("❌ Failed to load tasks", err);
      alert("Failed to load tasks");

    } finally {

      setLoading(false);

    }
  };


  // ================= FETCH CHILD COINS =================
  useEffect(() => {

    const fetchCoins = async () => {

      try {

        const res = await axios.get(
          "http://localhost:3000/api/task/child/me",
          { withCredentials: true }
        );

        setCoins(res.data.coins || 0);

      } catch (err) {

        console.error("❌ Failed to fetch coins", err);

      }

    };

    fetchCoins();

    const timer = setInterval(fetchCoins, 5000);

    return () => clearInterval(timer);

  }, []);



  // ================= AUTO CHEATING CHECK =================
  useEffect(() => {

    let timer;

    if (currentTask) {

      timer = setInterval(async () => {

        try {

          const res = await axios.get(
            "http://localhost:3000/api/task/status",
            { withCredentials: true }
          );

          if (res.data.terminated === true) {

            alert("🚨 Exam terminated due to cheating.");

            setCurrentTask(null);
            setCurrentQuestion(0);
            setAnswers({});
            fetchTasks();

          }

        } catch (err) {

          console.error("Status check failed", err);

        }

      }, 3000);

    }

    return () => timer && clearInterval(timer);

  }, [currentTask]);



  // ================= START TASK =================
  const startTask = async (task) => {

    try {

      await axios.post(
        "http://localhost:3000/api/task/start",
        { taskId: task._id },
        { withCredentials: true }
      );

      setCurrentTask(task);
      setCurrentQuestion(0);
      setAnswers({});

    } catch {

      alert("Unable to start task");

    }

  };



  // ================= SUBMIT ANSWER =================
  const submitAnswer = async (qIndex, selected) => {

    try {

      await axios.post(
        "http://localhost:3000/api/task/answer",
        {
          taskId: currentTask._id,
          questionIndex: qIndex,
          selectedAnswer: selected
        },
        { withCredentials: true }
      );

      setAnswers(prev => ({ ...prev, [qIndex]: selected }));

    } catch {

      alert("Answer submit failed");

    }

  };



  // ================= SUBMIT TASK =================
  const submitTask = async () => {

    try {

      await fetch("http://127.0.0.1:8000/stop-exam", {
        method: "POST"
      });

      const res = await axios.post(
        "http://localhost:3000/api/task/submit",
        { taskId: currentTask._id },
        { withCredentials: true }
      );

      alert("✅ Task submitted");

     
     
     
     
     
      // // ⭐ REWARD SYSTEM
      // const score = res.data?.score || 0;
      // const total = res.data?.totalQuestions || 1;

      // const percent = (score / total) * 100;

      // let reward = 10;

      // if (percent >= 90) reward = 100;
      // else if (percent >= 70) reward = 70;
      // else if (percent >= 50) reward = 40;

      // const newCoins = coins + reward;




// ⭐ REWARD SYSTEM (1 correct answer = 1 coin)
const score = res.data?.score || 0;

const reward = score;

const newCoins = coins + reward;






      // ⭐ SAVE COINS TO DATABASE
      await axios.post(
        "http://localhost:3000/api/task/add-coins",
        { coins: reward },
        { withCredentials: true }
      );

      setCoins(newCoins);

      alert(`🎉 You earned ${reward} coins!`);

      setCurrentTask(null);
      setCurrentQuestion(0);
      setAnswers({});

      fetchTasks();

    } catch (err) {

      console.error("Submit task error:", err);
      alert("❌ Task submit failed");

    }

  };


  
  // ================= TAB SWITCH DETECTION =================
  useEffect(() => {

    const handleVisibilityChange = () => {

      if (document.hidden && currentTask) {

        fetch("http://127.0.0.1:8000/tab-switch", {
          method: "POST"
        });

      }

    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };

  }, [currentTask]);



  if (loading) return <div className="p-10">Loading...</div>;



  // ================= TASK LIST =================
  if (!currentTask) {

    return (

      <div className="min-h-screen p-8 bg-purple-50">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">
            👨‍🎓 Student Dashboard
          </h1>

          <div className="bg-yellow-400 text-black px-6 py-3 rounded-xl font-bold shadow">
            🪙 Total Coins: {coins}
          </div>

        </div>

        {tasks.length === 0 ? (

          <p>No tasks assigned</p>

        ) : (

          tasks.map(task => (

            <div key={task._id} className="bg-white p-6 mb-4 rounded-xl shadow">

              <h3 className="text-xl font-bold">{task.title}</h3>

              <p className="mb-3">
                📚 {task.subject}
              </p>

              <button
                onClick={() => startTask(task)}
                className="bg-green-600 text-white px-6 py-3 rounded-xl"
              >
                🚀 Start Task
              </button>

            </div>

          ))

        )}

      </div>

    );

  }



  // ================= QUESTION VIEW =================
  const q = currentTask.aiQuestions[currentQuestion];
  const total = currentTask.aiQuestions.length;



  return (

    <div className="min-h-screen p-8 bg-indigo-50">

      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow">

        <div className="text-right mb-4 font-bold text-yellow-600">
          🪙 Coins: {coins}
        </div>

        <h2 className="text-xl font-bold mb-6">
          Q{currentQuestion + 1}. {q.question}
        </h2>

        {q.options.map((opt, i) => (

          <button
            key={i}
            onClick={() => submitAnswer(currentQuestion, i)}
            className={`w-full p-4 mb-3 border rounded-xl ${
              answers[currentQuestion] === i ? "bg-blue-100" : ""
            }`}
          >
            {String.fromCharCode(65 + i)}. {opt}
          </button>

        ))}

        <div className="flex justify-between mt-6">

          {currentQuestion > 0 && (

            <button
              onClick={() => setCurrentQuestion(q => q - 1)}
              className="px-6 py-3 bg-gray-200 rounded-xl"
            >
              Previous
            </button>

          )}

          {currentQuestion < total - 1 ? (

            <button
              onClick={() => setCurrentQuestion(q => q + 1)}
              className="px-6 py-3 bg-blue-600 text-white rounded-xl"
            >
              Next
            </button>

          ) : (

            <button
              onClick={submitTask}
              className="px-6 py-3 bg-green-600 text-white rounded-xl"
            >
              Submit Task
            </button>

          )}

        </div>

      </div>

    </div>

  );

};

export default StudentDashboard;