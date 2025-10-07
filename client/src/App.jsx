import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Register from "./pages/Register";
import Login from "./pages/Login";
import EventsList from "./pages/EventsList";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import PrivateRoute from "./components/PrivateRoute";
import Home from "./pages/Home";   // ✅ Import Home
import Footer from "./components/Footer";
import MyBookings from "./pages/MyBookings";
import AdminBookings from "./pages/AdminBookings";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <main>
          <Routes>
            {/* Home page */}
            <Route path="/" element={<Home />} />

            {/* Events */}
            <Route path="/events" element={<EventsList />} />
            
            {/* Auth */}
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            {/* Dashboards */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <UserDashboard />
              </PrivateRoute>
            } />

          <Route path="/my-bookings" element={
           <PrivateRoute>
              <MyBookings/>
            </PrivateRoute>
          } />
            <Route path="/admin" element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            } />
            <Route path="/admin" element={
              <PrivateRoute>
                <AdminDashboard/>
                </PrivateRoute>} />

              <Route
                path="/admin/bookings"
                element={
                <PrivateRoute>
                    <AdminBookings/>
                </PrivateRoute>
                }
              />
              <Route path="/my-bookings" element={
              <PrivateRoute>
                  <MyBookings/>
                </PrivateRoute>
              } />


            {/* 404 */}
            <Route path="*" element={<div className="p-6">Page not found</div>} />
          </Routes>
        </main>
            <Footer/>
      </div>
    </BrowserRouter>
  );
}
