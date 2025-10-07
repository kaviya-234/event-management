import React, { useEffect, useState } from "react";
import api, { bookEvent } from "../services/api";
import { getUser, isAdmin } from "../utils/auth";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    try {
      const res = await api.get("/api/events/all");
      setEvents(res.data || []);
    } catch (err) {
      console.error("Failed to load events", err);
      alert("Failed to load events");
    }
  }

  // Single, correct handleBook implementation
  async function handleBook(eventId) {
    const user = getUser(); // prefer the helper; fallback to localStorage if you don't have it
    if (!user) {
      alert("Please login to book events");
      return;
    }

    // prevent admins from booking
    if (isAdmin()) {
      alert("Admins cannot book events.");
      return;
    }

    setLoadingId(eventId);
    try {
      const res = await api.post(`/api/bookings/book?userId=${user.id}&eventId=${eventId}`);
      const booking = res.data;

      // Show friendly message
      if (booking && typeof booking === "object") {
        alert(`🎉 Booking successful for "${booking.event?.title || "Event"}"`);
      } else {
        alert("🎉 Booking successful");
      }

      // refresh events to reflect updated seats
      await fetchEvents();
    } catch (err) {
      console.error("Booking error:", err);
      const srv = err?.response?.data;
      const msg =
        (typeof srv === "string" && srv) ||
        (srv && srv.message) ||
        JSON.stringify(srv) ||
        err.message ||
        "Booking failed";
      alert("❌ " + msg);
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Upcoming Events</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((evt) => (
          <div key={evt.id} className="p-4 border rounded shadow-sm bg-white">
            <h3 className="text-lg font-bold">{evt.title}</h3>
            <p className="text-sm text-gray-600">{evt.description}</p>
            <div className="mt-2 text-sm text-gray-700">
              <span>{evt.location}</span> • <span>{evt.date}</span>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Seats: {evt.availableSeats ?? "N/A"}
              </div>

              {/* hide booking button for admins */}
              {!isAdmin() && (
                <button
                  onClick={() => handleBook(evt.id)}
                  disabled={loadingId === evt.id || (evt.availableSeats !== null && evt.availableSeats <= 0)}
                  className={`px-3 py-1 rounded text-white ${
                    evt.availableSeats !== null && evt.availableSeats <= 0 ? "bg-gray-400 cursor-not-allowed" : "bg-green-600"
                  }`}
                >
                  {loadingId === evt.id ? "Booking..." : (evt.availableSeats !== null && evt.availableSeats <= 0 ? "Full" : "Book")}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
