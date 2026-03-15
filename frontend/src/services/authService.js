// // src/services/authService.js

// /**
//  * Fake login function
//  * @param {Object} data - { email, password }
//  * @param {string} role - "student" or "parent"
//  */
// export const loginUser = async (data, role) => {
//   // 🔹 Simulate backend login (replace with real API call)
//   // Example: const res = await fetch("/api/login", { method: "POST", body: JSON.stringify({ ...data, role }) });
  
//   // Fake JWT token
//   const fakeToken = "jwt_token_example";
//   localStorage.setItem("token", fakeToken);
//   localStorage.setItem("role", role);

//   return true; // success
// };

// /**
//  * Fake signup function
//  * @param {Object} data - { email, password, name, etc. }
//  * @param {string} role - "student" or "parent"
//  */
// export const signupUser = async (data, role) => {
//   // 🔹 Simulate backend signup
//   // Example: const res = await fetch("/api/signup", {...})

//   const fakeToken = "jwt_token_example";
//   localStorage.setItem("token", fakeToken);
//   localStorage.setItem("role", role);

//   return true; // success
// };

// /**
//  * Logout user
//  */
// export const logoutUser = () => {
//   localStorage.removeItem("token");
//   localStorage.removeItem("role");
// };


// src/services/authService.js

const API_URL = "http://localhost:5000/auth";

/**
 * Login function (REAL backend)
 * @param {Object} data - { email, password }
 * @param {string} role - "user" (parent) or "child" (student)
 */
export const loginUser = async (data, role) => {
  const res = await fetch(`${API_URL}/${role}/login`, {
    method: "POST",
    credentials: "include", // ✅ allows cookie (JWT)
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Login failed");
  }

  const result = await res.json();

  // ✅ Store safe user info (NOT token)
  localStorage.setItem(
    "user",
    JSON.stringify({
      ...result.user,
      role,
    })
  );

  return true;
};

/**
 * Signup function (REAL backend)
 * @param {Object} data - { email, password, name }
 * @param {string} role - "user" or "child"
 */
export const signupUser = async (data, role) => {
  const res = await fetch(`${API_URL}/${role}/register`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Signup failed");
  }

  const result = await res.json();

  // ✅ Auto login after signup
  localStorage.setItem(
    "user",
    JSON.stringify({
      ...result.user,
      role,
    })
  );

  return true;
};

/**
 * Logout user
 */
export const logoutUser = async (role) => {
  await fetch(`${API_URL}/${role}/logout`, {
    credentials: "include",
  });

  localStorage.removeItem("user");
};
