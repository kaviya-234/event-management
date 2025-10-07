import React, { useEffect, useState } from "react";
import api from "../services/api";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const res = await api.get("/api/bookings/all");
      setBookings(res.data || []);
    } catch (err) {
      console.error(err);
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-6">Loading bookings...</div>;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">All Bookings (Admin)</h2>
      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="grid gap-3">
          {bookings.map(b => (
            <div key={b.id} className="p-4 border rounded bg-white shadow flex justify-between">
              <div>
                <div className="font-semibold">{b.event?.title || "Event"}</div>
                <div className="text-sm text-gray-600">{b.user?.username} — {b.user?.email}</div>
                <div className="text-xs text-gray-500">Booked on {b.bookingDate ? new Date(b.bookingDate).toLocaleString() : "N/A"}</div>
              </div>
              <div className="text-sm text-gray-700">
                <div>{b.event?.location}</div>
                <div>{b.event?.date}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
