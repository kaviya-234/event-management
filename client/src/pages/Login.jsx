// src/pages/Login.jsx
import React, { useState } from "react";
import api from "../services/api";
import { saveUser } from "../utils/auth";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();              // stop normal browser form submit/navigation
    setMsg("");
    setLoading(true);

    try {
      const res = await api.post("/api/users/login", form);
      const data = res.data;

      // Case A: backend sends a user object (ideal)
      if (data && typeof data === "object" && data.email) {
        saveUser(data);
        navigate(data.role === "ADMIN" ? "/admin" : "/dashboard");
        return;
      }

      // Case B: backend sends a plain success string (e.g. "Login successful!")
      if (typeof data === "string") {
        const text = data.toLowerCase();
        if (text.includes("success")) {
          // Create a minimal user object locally so front-end can proceed.
          // NOTE: This is a fallback for simple/demo backends — ideally backend should return the user JSON.
          const fakeUser = {
            id: null,
            username: form.email.split("@")[0] || form.email,
            email: form.email,
            role: "USER", // assume USER on fallback
          };
          saveUser(fakeUser);
          navigate("/dashboard");
          return;
        }
        // else, server returned a message (invalid credentials)
        setMsg(data);
        return;
      }

      // Unexpected response type
      setMsg("Login failed: unexpected response from server");
   } catch (err) {
  // For debugging, keep the server payload in console
  console.error("Login error:", err);

  // Prefer server message if available, otherwise fallback to text
  const server = err?.response?.data;
  const text =
    (typeof server === "string" && server) ||
    (server && server.message) ||   // most Spring errors include .message
    (server && server.error) ||     // fallback
    err.message ||
    "Login failed";

  setMsg(text); // <-- ALWAYS set a string (not an object)
}
 finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>

      {msg && <div className="mb-3 text-sm text-red-600">{String(msg)}</div>}

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          type="email"
          className="w-full border p-2 rounded"
          required
        />

        <input
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          type="password"
          className="w-full border p-2 rounded"
          required
        />

        <button
          type="submit"                         // important: explicit submit
          className="w-full bg-green-600 text-white p-2 rounded"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
