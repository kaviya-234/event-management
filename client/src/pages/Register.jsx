import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "", role: "USER" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/api/users/register", form);
    setMsg("✅ Registered successfully! Redirecting to login...");
    setTimeout(() => navigate("/login"), 1500); // 1.5 seconds delay
  } catch (err) {
    const errorData = err.response?.data;
    let errorMsg = "Registration failed";
    if (typeof errorData === "string") errorMsg = errorData;
    else if (errorData?.message) errorMsg = errorData.message;
    setMsg(errorMsg);
  }
};

  return (
    <div className="max-w-md mx-auto p-6 mt-10 bg-white rounded shadow">
      <h2 className="text-2xl font-semibold mb-4">Register</h2>
      {msg && <div className="mb-3 text-sm text-red-600">{msg}</div>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input name="username" value={form.username} onChange={handleChange}
               placeholder="Username" className="w-full border p-2 rounded" required />
        <input name="email" value={form.email} onChange={handleChange}
               placeholder="Email" type="email" className="w-full border p-2 rounded" required />
        <input name="password" value={form.password} onChange={handleChange}
               placeholder="Password" type="password" className="w-full border p-2 rounded" required />
        <select name="role" value={form.role} onChange={handleChange} className="w-full border p-2 rounded">
          <option value="USER">User</option>
          <option value="ADMIN">Admin</option>
        </select>
        <button className="w-full bg-blue-600 text-white p-2 rounded">Register</button>
      </form>
    </div>
  );
}
