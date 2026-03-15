// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, logoutUser, signupUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState({ token: null, role: null });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    if (token && role) setUser({ token, role });
  }, []);

  const login = async (data, role) => {
    await loginUser(data, role);
    setUser({ token: localStorage.getItem("token"), role });
  };

  const signup = async (data, role) => {
    await signupUser(data, role);
    setUser({ token: localStorage.getItem("token"), role });
  };

  const logout = () => {
    logoutUser();
    setUser({ token: null, role: null });
    navigate("/get-started");
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 🔹 Hook for convenience
export const useAuth = () => useContext(AuthContext);
