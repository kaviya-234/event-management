// src/pages/UserDashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { getUser, isAdmin } from "../utils/auth";

export default function UserDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEvents();
  }, []);

  async function loadEvents() {
    try {
      const res = await api.get("/api/events/all");
      setEvents(res.data || []);
    } catch (err) {
      console.error("Failed to load events", err);
    } finally {
      setLoading(false);
    }
  }

  // If an admin opens this page by mistake, send them to Admin dashboard
  useEffect(() => {
    if (isAdmin()) navigate("/admin");
  }, [navigate]);

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            Welcome{user?.username ? `, ${user.username}` : ""} 👋
          </h1>
          <p className="text-gray-600">
            Browse upcoming events below. To book, go to the Events page.
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/events")}
            className="px-4 py-2 bg-green-600 text-white rounded"
          >
            Go to Events
          </button>
          <button
            onClick={() => navigate("/my-bookings")}
            className="px-4 py-2 border rounded"
          >
            My Bookings
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow p-4">
        <h2 className="text-lg font-semibold mb-4">Upcoming Events</h2>

        {loading ? (
          <div className="text-gray-600">Loading...</div>
        ) : events.length === 0 ? (
          <div className="text-gray-600">No events found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {events.map((evt) => (
              <div key={evt.id} className="p-4 border rounded">
                <h3 className="font-bold">{evt.title}</h3>
                <p className="text-sm text-gray-600 line-clamp-2">
                  {evt.description || "—"}
                </p>
                <div className="mt-2 text-sm text-gray-700">
                  <span>{evt.location}</span> • <span>{evt.date}</span>
                </div>
                <div className="mt-3 text-xs text-gray-500">
                  Seats available: {evt.availableSeats ?? "N/A"}
                </div>

                {/* NOTE: No booking button here as requested */}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
