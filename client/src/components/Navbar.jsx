import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUser, clearUser, isAdmin } from "../utils/auth";

export default function Navbar() {
  const user = getUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    clearUser();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link to="/" className="text-lg font-bold">
          EventMgmt
        </Link>
      {/* ... */}
        {user && !isAdmin() && (
          <Link to="/my-bookings" className="text-sm text-gray-600 hover:text-gray-900">My Bookings</Link>
        )}
        
        {/* Links */}
        <div className="flex items-center gap-6">
          <Link to="/events" className="hover:underline">
            Events
          </Link>

          {user && isAdmin() && (
            <Link to="/admin" className="hover:underline">
              Admin
            </Link>
          )}

          {user && !isAdmin() && (
            <Link to="/dashboard" className="hover:underline">
              Dashboard
            </Link>
          )}

          {!user ? (
            <>
              <Link to="/login" className="hover:underline">
                Login
              </Link>
              <Link to="/register" className="hover:underline">
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-sm">Hi, {user.username}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
