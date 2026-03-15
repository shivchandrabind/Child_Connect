






// src/App.jsx - COMPLETE UPDATED CODE
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

import GetStarted from "./pages/GetStarted";

// ✅ EXISTING AUTH PAGES (Keep all)
import ParentSignup from "./pages/ParentSignup";
import ParentLogin from "./pages/ParentLogin";
import ParentDashboard from "./pages/ParentDashboard";
import CreateTask from "./pages/CreateTask";

import StudentSignup from "./pages/StudentSignup";
import StudentLogin from "./pages/StudentLogin";
import StudentDashboard from "./pages/StudentDashboard";

// 🔐 PROTECTED ROUTE
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* 🏠 HOME PAGE */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Services />
              <Contact />
              <Footer />
            </>
          }
        />

        {/* 🚀 GET STARTED */}
        <Route path="/get-started" element={<GetStarted />} />

        {/* 👨‍👩‍👧 PARENT AUTH */}
        <Route path="/parent/signup" element={<ParentSignup />} />
        <Route path="/parent/login" element={<ParentLogin />} />

        {/* 🔒 PARENT PROTECTED ROUTES */}
        <Route
          path="/parent/dashboard"
          element={
            <ProtectedRoute allowedRole="user">
              <ParentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/parent/create-task"
          element={
            <ProtectedRoute allowedRole="user">
              <CreateTask />
            </ProtectedRoute>     
          }
        />

        {/* 👨‍🎓 STUDENT AUTH */}
        <Route path="/student/signup" element={<StudentSignup />} />
<Route path="/student/login" element={<StudentLogin />} />

        {/* 🔒 STUDENT PROTECTED ROUTES */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRole="child">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        {/* ✅ NEW AI TASK ROUTES (Optional - agar chahiye toh uncomment karo) */}
        {/* 
        <Route
          path="/parent/ai-task-creator"
          element={
            <ProtectedRoute allowedRole="user">
              <AITaskCreator />
            </ProtectedRoute>
          }
        />
        */}
      </Routes>
    </>
  );
}

export default App;
